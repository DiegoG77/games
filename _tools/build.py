#!/usr/bin/env python3
"""Turns an artifact's files into its website. See ../CLAUDE.md

  python3 _tools/build.py <name> <folder with every file of the artifact>

Icons and fonts are already in each site's folder and are kept."""
import os,re,json,shutil,hashlib,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))+'/';O=os.path.dirname(H[:-1])+'/'
SITES={'abicedario':('Abicedario','#b5175e','es'),'momcabulary':('Momcabulary','#b5175e','en'),'abcece':('ABCece','#b5175e','en'),'diegocade':('Diegocade','#0f1318','en'),'abucedario':('Abucedario','#1f4468','es'),'gabbycedario':('Gabbycedario','#6a3fb0','en')}
FACES=[('Fraunces','500 600','fraunces.woff2'),('Fredoka','300 700','fredoka.woff2')]+[(n,w,f'{p}-{w}.woff2') for n,p,W in(('Russo One','russo-one',(400,)),('Chakra Petch','chakra-petch',(500,600,700)),('Zilla Slab','zilla-slab',(500,600,700)),('Fira Sans','fira-sans',(500,600,700))) for w in W]
def fonts(url,d):
    want=[x for x in FACES if x[0].replace(' ','+') in url];known={x[0].replace(' ','+') for x in FACES}
    for n in re.findall(r'family=([^:&]+)',url):assert n in known,'a new font: add its woff2 to fonts/ and a line to FACES: '+n
    for n,w,f in want:assert os.path.exists(d+'fonts/'+f),f
    return '<style>'+''.join(f'@font-face{{font-family:"{n}";font-style:normal;font-weight:{w};font-display:swap;src:url(fonts/{f}) format("woff2")}}' for n,w,f in want)+'</style>'
def one(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:90]);return t.replace(a,b)
px=lambda x:re.sub(r'(\d+)px',lambda m:m[0] if int(m[1])<4 or m[1]=='99' else f'calc({m[1]}px*var(--u))',x)
if len(sys.argv)!=3 or sys.argv[1] not in SITES:sys.exit(__doc__)
slug,src=sys.argv[1],sys.argv[2].rstrip('/');name,bar,lang=SITES[slug]
if 1:
    d=O+slug+'/'
    for f in os.listdir(d): # everything but the icons and fonts is made again
        if f!='fonts' and not f.endswith('.png'):os.remove(d+f)
    t=open(src+'/index.html').read()
    t=re.sub(r'<meta name="claude:search"[^>]*>\n?','',t);m=re.search(r'<link rel="stylesheet" href="(https://fonts[^"]*)">',t);t=t.replace(m[0],fonts(m[1],d))
    head=f'''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex"><meta name="theme-color" content="{bar}"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="{name}"><meta name="format-detection" content="telephone=no">
<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="apple-touch-icon.png">
<script>/* on an iPhone the icon opens the address it was made from, so a save can travel in it */document.write('<link rel="manifest" href="'+(/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1?'app-ios':'app')+'.webmanifest">')</script>'''
    t=one(t,'<meta name="viewport" content="width=device-width,initial-scale=1">',head)
    css=px(open(H+'site.css').read())
    if slug=='diegocade':css+=':root:not(.th){--bar:#0f1318}html{background:#0f1318}'
    t=one(t,'<script src="words.js"></script>','<style>'+css+'</style>\n<dialog id="ins" aria-labelledby="insh"></dialog>\n<script src="words.js"></script>')
    t=one(t,'<script src="keepui.js"></script>','<script src="keepui.js"></script>\n<script src="site.js"></script>')
    open(d+'index.html','w').write(t)
    need=set(re.findall(r'(?:src|href)="([\w-]+\.(?:js|css))"',t))-{'site.js'}
    # files that a script fetches later, by name (three.js, for everything in 3D)
    for f in list(need):need|={x for x in re.findall(r'''["'`]\.?/?([\w-]+\.(?:js|css|png|webp|mp3|json))\b''',open(src+'/'+f).read()) if os.path.exists(src+'/'+x)}
    assert 'three.js' in need
    for f in sorted(need):
        x=open(src+'/'+f).read()
        if f=='keep.js':
            x=one(x,"lasts=()=>cloud?'yes':!APPLE||!framed?'yes':crumbs()?'week':'no'","lasts=()=>!APPLE||navigator.standalone===true?'yes':'week'")
            # the first time a new version opens, it sets the save aside exactly as the version before left it
            ver=hashlib.sha1(b''.join(open(src+'/'+g,'rb').read() for g in ['index.html']+sorted(need))).hexdigest()[:10]
            x=one(x,"if(o){for(const c of o.cats","if(o){if(get(KEY+'-ver')!=='"+ver+"'){put(KEY+'-was',raw);put(KEY+'-ver','"+ver+"')}for(const c of o.cats")
            i=x.index('// WHY THERE ARE');j=x.index('// FOR EVERY UPDATE');x=x[:i]+'// The save lives on this device, in localStorage, IndexedDB and cookies. On an iPhone, the Home Screen app keeps its own, apart from Safari.\n//\n'+x[j:]
        if f=='keepui.js':
            x=one(x,"l==='no'?empty?w().back_:w().risk:w().on","empty?w().back_:w().on")
            for l,b in(('en','Everything is saved on this device by itself. Safari can forget after a week without playing, so put the game on your Home Screen: there it stays.'),('es','Todo se guarda solo en este aparato. Safari se puede olvidar después de una semana sin jugar, así que pon el juego en tu pantalla de inicio: ahí se queda.')):
                m=list(re.finditer(r"week:'[^']*'",x));k=0 if l=='en' else 1
                if k<len(m):x=x[:m[k].start()]+"week:'"+b+"'"+x[m[k].end():]
        open(d+f,'w').write(x)
    sj=open(H+'site.js').read().replace('@NAME@',name);two='es:{' in open(src+'/buzz.js').read()
    if not two:
        i=sj.index('\nes:{h:');j=sj.index("inicio'}};",i);sj=sj[:i].rstrip(',')+sj[j+len("inicio'"):].replace('}};','};',1)
    open(d+'site.js','w').write(sj)
    man={'name':name,'short_name':name,'id':'./','scope':'./','start_url':'./','display':'standalone','display_override':['fullscreen','standalone'],'orientation':'any','background_color':bar,'theme_color':bar,'lang':lang if two else 'en','icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'},{'src':'icon-mask.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]}
    json.dump(man,open(d+'app.webmanifest','w'),indent=1);ios={k:v for k,v in man.items() if k not in('start_url','id','display_override')};json.dump(ios,open(d+'app-ios.webmanifest','w'),indent=1)
    L=sorted(os.path.relpath(os.path.join(r,f),d) for r,_,fs in os.walk(d) for f in fs);h=hashlib.sha1()
    for f in L:h.update(open(d+f,'rb').read())
    open(d+'sw.js','w').write(open(H+'sw.js').read().replace('@V@',slug+'.'+h.hexdigest()[:10]).replace('@SLUG@',slug).replace('@FILES@',json.dumps(['./']+[f for f in L if f!='index.html'])))
    for f in L:
        if f.endswith('.js'):subprocess.run(['node','--check',d+f],check=True)
    print(slug,len(L),sum(os.path.getsize(d+f) for f in L)//1024,'KB',two)
