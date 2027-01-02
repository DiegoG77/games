#!/usr/bin/env python3
"""Does the new version keep everybody's progress? Run after build.py and before committing.

  python3 _tools/check_saves.py [names...]

For each game: opens the version that is published now (git HEAD), plays, leaves games half done, lets the update arrive the way it does on a
phone, and compares the whole save, field by field. Anything gone or changed is an error, and then the update must not go out."""
import sys,os,json,subprocess,shutil,tempfile,threading,http.server,functools,re
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));ALL=['abicedario','momcabulary','abcece','diegocade','abucedario','gabbycedario'];names=sys.argv[1:] or ALL
PLAY="""()=>{s.lang='en';s.met=s.met2=s.met3=s.met4=s.met9=true;s.wins=7;const d=clock().day;for(let k=d-3;k<=d;k++)for(const g of['guess','soup','tangle','links','cross','mini','trivia','geo'])keepStreak(g+'-en',k);
 start(12);bx().cur.found=[lev().words[0][0]];s.soup.en.done=12;Hub.start('tangle',3);Hub.start('links',2);Hub.start('geo',1);Spin.start(4,true);Jong.start(2,true);s.owe={n:6,bag:[3,4]};s.poker.roll=7777;s.poker.learn=4;s.th.got=['rose','lemon'];s.th.on='rose';
 s.chess.lv[2]=3;s.chess.cur={o:3,c:0,ms:['e2e4','e7e5'],log:[],h:0};s.buzz.met=1;s.buzz.wins=4;s.buzz.streak=2;s.buzz.best=8800;
 if(window.Cats||typeof Cats!=='undefined'){s.cats.co=432;s.cats.cats=[{id:1,n:'Zoe',c:2,so:1,x:333,b:{fluff:.5,ear:1,chub:0},at:Date.now(),need:{}}]}
 if(typeof Big!=='undefined'){Big.S().met=1;const r=Big.open(2);r.a[0]='q';r.a[1]='z';r.ms=61000;r.on=1;Big.mem().d[5]={ms:900000,h:2,ck:1}}
 if(typeof Town!=='undefined'){const t=Town.S();t.gem={0:3,17:1};t.gs=[0,17];t.fish={4:22};t.cafe=6;t.mine=5;t.roof=321;t.spin=20400;t.sets=[1];s.cats.own=['xla','xw6']}
 if(typeof Tavern!=='undefined'){s.tav={n:13,st:{0:3,1:2,12:1},co:777,sp:5,up:{broom:2,cook:1,d_rug:1},own:{dress:{2:1},pet:{0:1}},look:{dress:2,hat:0,hair:1,hairc:3,pet:0,theme:0},sv:140,mus:0,wt:2,xs:2,best:{12:240},gb:{goblin:44},gc:{goblin:2},fl:[13,2],seen:{r:1,p0:1}}}
 s.ins=1;menu();save();Keep.flush();return JSON.stringify(s)}"""
def lost(a,b,p=''):
    if isinstance(a,dict)and isinstance(b,dict):return[x for k in a if k not in('at','noted')for x in(lost(a[k],b[k],p+'.'+k)if k in b else[p+'.'+k+' is gone'])]
    if isinstance(a,list)and isinstance(b,list)and len(b)>=len(a):return[x for i,v in enumerate(a)for x in lost(v,b[i],p+f'[{i}]')]
    return[]if a==b else[f'{p}: {str(a)[:60]} -> {str(b)[:60]}']
W=tempfile.mkdtemp();site=W+'/games';H=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda*a:None}),directory=W)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();bad=0
with sync_playwright()as p:
    b=p.chromium.launch(executable_path=next((x for x in('/usr/bin/google-chrome','/usr/bin/chromium')if os.path.exists(x)),None))
    for n in names:
        shutil.rmtree(site,ignore_errors=True);os.makedirs(site);subprocess.run(f'git -C "{R}" archive HEAD {n} | tar -x -C "{site}"',shell=True,check=True)
        U=f'http://localhost:{srv.server_port}/games/{n}/';c=b.new_context(viewport={'width':390,'height':720});E=[];err=lambda e:E.append(str(e)[:200])
        g=c.new_page();g.on('pageerror',err);g.goto(U);g.wait_for_function('navigator.serviceWorker.controller',timeout=30000);g.wait_for_timeout(800)
        g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");old=json.loads(g.evaluate(PLAY));code=g.evaluate('Keep.code()');g.wait_for_timeout(1500);t0=g.evaluate('performance.timeOrigin')
        ver=lambda:re.search(r"V='([^']*)'",open(f'{site}/{n}/sw.js').read())[1]
        v0=ver();shutil.rmtree(f'{site}/{n}');shutil.copytree(f'{R}/{n}',f'{site}/{n}');v1=ver();why=[]
        if v0==v1:print(n,'nothing new to publish');c.close();continue
        # the update arrives by itself while the menu is open
        g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");g.evaluate("()=>{navigator.serviceWorker.getRegistration().then(r=>r.update())}")
        for _ in range(60):
            g.wait_for_timeout(500)
            try:
                if g.evaluate('performance.timeOrigin')!=t0 and v1 in g.evaluate('caches.keys()'):break
            except Exception:pass
        else:why.append('the update never arrived')
        g.wait_for_timeout(2000);why+=lost(old,json.loads(g.evaluate('JSON.stringify(s)')))
        if g.evaluate("(()=>{const k=KEY+'-was',x=localStorage.getItem(k);return !x})()"):why.append('no safety copy of the save')
        if not g.evaluate('async c=>!!await Keep.peek(c)',code):why.append('a save code from before no longer works')
        # and games left half done can go on
        g.evaluate("()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());start(12);Jong.start(2);Spin.start(4);Hub.start('tangle',3);Hub.start('links',2);menu()}");g.wait_for_timeout(600)
        g.close();g=c.new_page();g.on('pageerror',err);g.goto(U);g.wait_for_timeout(1500);z=json.loads(g.evaluate('JSON.stringify(s)'));why+=[x for x in lost({k:old[k]for k in('wins','daily','cats','poker','th','owe','chess','buzz','big','tav')if k in old},z)]
        why+=['error on the page: '+e for e in E];bad+=bool(why);print(n,'PROGRESS WOULD BE LOST'if why else'keeps everything',f'({v0} to {v1})');[print('   ',x)for x in why[:12]];c.close()
sys.exit(1 if bad else 0)
