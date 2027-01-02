// Everything the cottage knows by heart: coats, characters, little hats, toys, tricks, finds and all the words.
const CatData=(()=>{
// a base, b second color (stripes, points), c patches. r how rare: 1 common, 2 special, 3 very special
const COATS=[
{n:['Orange tabby'],r:1,a:'#eaa55c',b:'#bb652b',stripe:.85,muzzle:1,belly:.45,socks:.3,eyes:['#6fb06a','#d99a35']},
{n:['Gray tabby'],r:1,a:'#918e98',b:'#4d4a55',stripe:.9,muzzle:.9,belly:.3,eyes:['#79b84f','#e0b23a']},
{n:['Tuxedo'],r:1,a:'#3a3540',muzzle:1.1,blaze:1,belly:.7,socks:.4,tip:.2,eyes:['#e8c23c','#79b84f']},
{n:['Calico'],r:1,a:'#fbf6f0',b:'#3b3236',c:'#e79a4e',patch:.44,patch2:.4,eyes:['#d99a35','#79b84f']},
{n:['All white'],r:1,a:'#fdf8f3',eyes:['#5aa9e6','#e0b23a']},
{n:['Midnight'],r:1,a:'#322d3b',nose:'#5a4450',whisk:'#e8e4f0',rim:'#b8b0ff',eyes:['#e8c23c','#9fd35a']},
{n:['Cream'],r:1,a:'#f2d3a6',b:'#dcae74',stripe:.35,muzzle:.9,belly:.5,eyes:['#d99a35','#5aa9e6']},
{n:['Tortoiseshell'],r:1,a:'#4a3638',b:'#2e2529',c:'#cf7f3d',patch:.5,patch2:.3,eyes:['#e8c23c','#79b84f']},
{n:['Siamese'],r:2,a:'#f3e3cf',b:'#6b4433',points:.95,nose:'#a8727a',eyes:['#4f9fe8']},
{n:['Blue shorthair'],r:2,a:'#8393a8',b:'#66768c',nose:'#6f7480',rim:'#d9e8ff',eyes:['#e09a2c']},
{n:['Cinnamon roll'],r:2,a:'#f7e6d3',b:'#c98754',stripe:.8,muzzle:1,belly:.6,eyes:['#79b84f','#5aa9e6']},
{n:['Snow leopard'],r:2,a:'#e9e6e4',b:'#77727a',patch2:.42,muzzle:1,belly:.5,eyes:['#7fc4d9']},
{n:['Chocolate'],r:2,a:'#75503f',b:'#4e3228',stripe:.3,muzzle:.7,nose:'#7a4c4c',eyes:['#9fd35a','#e0b23a']},
{n:['Lilac'],r:2,a:'#cdbfd0',b:'#a28fa8',points:.8,nose:'#c78fa5',eyes:['#8fb7ef']},
{n:['Peach'],r:2,a:'#ffc9a8',b:'#f3a27c',stripe:.5,muzzle:1,socks:.35,tip:.25,eyes:['#6fb06a']},
{n:['Little tiger'],r:3,a:'#f39a3c',b:'#33241f',stripe:1,muzzle:1.15,belly:.7,socks:.12,eyes:['#d9b435']},
{n:['Strawberry milk'],r:3,a:'#ffd9e2',b:'#f7a9bf',stripe:.55,muzzle:1,belly:.6,socks:.35,tip:.3,eyes:['#e77fa2','#7fc4d9']},
{n:['Moonlight'],r:3,a:'#cfd6f2',b:'#7f8bc9',points:.75,stripe:.25,tip:.3,rim:'#e6ecff',nose:'#a99bd0',eyes:['#8f7fe0']},
{n:['Lavender'],r:3,a:'#d9c7f2',b:'#b394dd',stripe:.5,muzzle:1,belly:.6,tip:.3,nose:'#c98fc0',eyes:['#9a7be0','#6fc0a5']},
{n:['Golden'],r:3,a:'#f0c566',b:'#c98a2a',stripe:.6,muzzle:1,belly:.6,rim:'#fff0b0',nose:'#d98f7a',eyes:['#5fb27a']},
// magic: the pattern in cat3d.js
{n:['Little Boss'],r:4,magic:1,a:'#ffc4d8',b:'#f2437f',c:'#ff8db4',muzzle:1,socks:.3,nose:'#e8457c',rim:'#ffd0e2',eyes:['#d6336c','#8a5be0']},
{n:['Galaxy'],r:4,magic:2,a:'#2a1f5c',b:'#8a3fd1',c:'#2fb6c9',nose:'#b77be8',whisk:'#e8e4ff',rim:'#b9a4ff',eyes:['#7fe9ff','#ffb3f4']},
{n:['Rainbow'],r:4,magic:3,a:'#fffafc',b:'#ffd9ec',c:'#cfe8ff',nose:'#ff9ec0',rim:'#ffffff',eyes:['#4fb3f0','#a06be8']},
{n:['Ember'],r:4,magic:4,a:'#2c2428',b:'#ff5a14',c:'#ffc23d',nose:'#ff7a3c',whisk:'#ffd9a8',rim:'#ff9a5c',eyes:['#ffb21f','#ff6a2a']},
{n:['Forest spirit'],r:4,magic:5,a:'#a6d9a4',b:'#2f8a55',c:'#fff6fb',muzzle:1,belly:.25,nose:'#e59aa8',rim:'#e9ffd9',eyes:['#e0a92e','#3fae8a']}];
// f: favorite toy, z: favorite place to be petted, w: favorite food
const SOUL=[{k:'play',n:['Playful'],d:['Everything is a toy. Including your charger.'],v:1.35},{k:'sleepy',n:['Sleepy'],d:['Professional napper. You two should compare notes.'],v:.7},{k:'shy',n:['Shy'],d:['Hides first. Then never leaves your room. Like you in mine.'],v:.9},{k:'brave',n:['Brave'],d:['Once fought a vacuum cleaner. Won.'],v:1.15},{k:'greedy',n:['Hungry'],d:['Can hear a chip bag from three houses away. Related to you.'],v:.95},{k:'chatty',n:['Chatty'],d:['Has opinions about everything. You’ll have so much to talk about.'],v:1.05}];
const NAMES=['Mochi','Luna','Peaches','Biscuit','Nube','Kiwi','Olive','Churro','Pepper','Coco','Maple','Mango','Pickles','Rosie','Taro','Honey','Waffles','Olive','Poppy','Bean','Miso','Daisy','Simba','Pancake','Nala','Tofu','Cookie','Clementine','Frida','Pudding'];
// What can be worn. at: head, face or neck
const WEAR=[['w1','head',['Pink bow'],40,1],['w2','neck',['Bell collar'],50,1],['w3','head',['Red bow'],60,2],['w4','head',['Flower crown'],120,3],['w5','neck',['Bandana'],90,3],['w6','face',['Heart glasses'],150,4],['w7','head',['Party hat'],110,4],['w8','head',['Beret'],170,5],['w9','neck',['Pearls'],220,6],['w10','head',['Strawberry hat'],240,7],['w11','neck',['Bow tie'],160,6],['w12','head',['Tiny crown'],600,10]];
const TOYS=[['ball',['Ball'],0,1],['wand',['Feather'],0,1],['bubbles',['Bubbles'],70,2],['laser',['Laser'],130,3],['mouse',['Wind-up mouse'],200,4],['box',['The box'],90,5]];
const FOOD=[['kib',['Kibble'],0,1,2],['tuna',['Tuna'],10,1,6],['chick',['Chicken'],14,2,8],['salm',['Salmon'],20,4,11],['cake',['Fish cake'],32,6,17]];
const TRICKS=[['paw','tap',['High five'],['Tap your cat']],['beg','up',['Stand up'],['Swipe up']],['down','down',['Lie down'],['Swipe down']],['roll','side',['Roll over'],['Swipe sideways']],['spin','circle',['Spin'],['Draw a circle']],['dead','hold',['Play dead'],['Press and hold']],['wave','zig',['Wave'],['Draw a zigzag']]];
const CUPS=[[['Kitten Cup'],1,2,7,[70,40,25,15]],[['Village Cup'],3,3,6,[130,75,45,25]],[['Rose Cup'],5,4,5.2,[210,120,70,40]],[['Silver Cup'],8,5,4.5,[320,180,100,60]],[['Grand Whisker'],11,7,3.8,[500,280,160,90]]];
// The finds: [names, a line about it, drawing as color and path on a 40 by 40 sheet]
const FINDS=[[['Feather'],['She says a bird gave it to her. The bird disagrees.'],[['#8fc7ea','M31 5C16 6 9 17 10 29L7 35l2 1 3-5C25 31 33 21 31 5z'],['#5a94bf','M29 8C20 14 14 22 11 31l1 .6C15 23 21 15 29 8z']]],
[['Button'],['Somewhere, a coat is open.'],[['#ef6f91','M20 5a15 15 0 1 0 .01 0z'],['#c94a70','M20 9a11 11 0 1 0 .01 0z'],['#ffd9e2','M16 14a2.500 2.500 0 1 0 .01 0zM24 14a2.500 2.500 0 1 0 .01 0zM16 21a2.500 2.500 0 1 0 .01 0zM24 21a2.500 2.500 0 1 0 .01 0z']]],
[['Acorn'],['Stolen from a squirrel. Allegedly.'],[['#c98f4e','M10 17h20c0 10-5 15-10 19-5-4-10-9-10-19z'],['#7d5233','M8 17c0-7 5-10 12-10s12 3 12 10zM18 3h4v6h-4z']]],
[['Seashell'],['The sea is two hours away. She won’t explain.'],[['#ffc9b5','M20 6c10 0 15 9 14 17L24 34h-8L6 23C5 15 10 6 20 6z'],['#f09c86','M19 9h2v24h-2zM11 12l2-1 5 22h-2zM29 12l-2-1-5 22h2z']]],
[['Old key'],['It opens something. That’s next year’s adventure.'],[['#e2b13a','M13 6a9 9 0 0 1 8 13l13 13-1 4h-5v-4h-4v-4h-4l-3-4A9 9 0 1 1 13 6zm-1 5a4 4 0 1 0 .01 0z']]],
[['Four-leaf clover'],['She tried to eat the fifth leaf.'],[['#5fb26a','M20 19C12 14 10 5 15 5c3 0 5 3 5 6 0-3 2-6 5-6 5 0 3 9-5 14zM20 19c5-8 14-10 14-5 0 3-3 5-6 5 3 0 6 2 6 5 0 5-9 3-14-5zM20 19C15 11 6 9 6 14c0 3 3 5 6 5-3 0-6 2-6 5 0 5 9 3 14-5z'],['#3f8a4d','M19 19h2.500c0 7 2 12 5 16l-3 1c-3-4-4.500-10-4.500-17z']]],
[['Ribbon'],['It was on a gift. It still might have been.'],[['#e0487a','M20 16c-6-8-15-9-15-2s8 8 15 4c7 4 15 3 15-4s-9-6-15 2z'],['#a82a58','M18 18l-7 17 6-3 4 4 1-18zM22 18l7 16-5-2-4 4-1-18z']]],
[['Marble'],['The other cats want it. It’s complicated.'],[['#7fc4d9','M20 5a15 15 0 1 0 .01 0z'],['#fff8','M9 22c8-10 14 6 22-5-1 12-16 14-22 5z'],['#ffffff','M14 10a4 3 0 1 0 .01 0z']]],
[['Red leaf'],['The best one on the street. She checked them all.'],[['#e0603a','M20 4l4 8 6-3-1 8 7 2-6 5 2 5-9-1-1 8h-4l-1-8-9 1 2-5-6-5 7-2-1-8 6 3z']]],
[['Tiny bell'],['Now everybody knows where she is. She regrets it.'],[['#f2c14e','M20 5c7 0 10 5 10 12v7l4 5H6l4-5v-7C10 10 13 5 20 5z'],['#b9862a','M16 30h8a4 4 0 0 1-8 0zM18 2h4v4h-4z']]],
[['Pine cone'],['Carried it for forty minutes. Very proud.'],[['#8a5f3f','M20 4c8 5 11 12 11 19s-5 12-11 13C14 35 9 30 9 23S12 9 20 4z'],['#6a4429','M12 15l8 5 8-5v3l-8 5-8-5zM10 22l10 6 10-6v3l-10 6-10-6z']]],
[['Love letter'],['From the orange cat next door. I don’t approve of him.'],[['#fff3e4','M4 9h32v23H4z'],['#e8d3bd','M4 9l16 13L36 9v3L20 25 4 12z'],['#e0487a','M20 28c-8-6-5-11 0-7 5-4 8 1 0 7z']]],
[['Mushroom'],['Do not eat. She’s already been told.'],[['#fff3e0','M15 20h10l2 14H13z'],['#e04f5f','M4 21C5 10 12 5 20 5s15 5 16 16z'],['#ffffff','M13 11a2.500 2.500 0 1 0 .01 0zM24 9a3 3 0 1 0 .01 0zM29 15a2 2 0 1 0 .01 0z']]],
[['Glass heart'],['She left it on your pillow. Better than what I’d leave.'],[['#ff8fae','M20 35C2 23 7 7 15 8c3 0 5 3 5 5 0-2 2-5 5-5 8-1 13 15-5 27z'],['#ffd3de','M11 13c2-3 5-2 5 0-3 0-5 3-5 6-2-2-1-5 0-6z']]],
[['Lost ring'],['We put up a poster. Nobody came. Finders keepers, like my sweater.'],[['#e2b13a','M20 13a11 11 0 1 0 .01 0zm0 4a7 7 0 1 1-.01 0z'],['#8fd3f5','M14 4h12l4 5-10 8L10 9z']]],
[['Fallen star'],['Still warm. She took it from somebody’s plate. Respect.'],[['#ffd34d','M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'],['#fff3c0','M20 9l2 7-6 3z']]]];
const FAMS=[['Rosa and her bakery'],['a librarian with three chairs'],['twins who already painted a tiny door'],['a retired sailor'],['the florist on the corner'],['a very tall man named Tiny'],['a piano teacher'],['a couple with a big sunny window']];
const POST=[['She sleeps in the flour. We’ve stopped fighting it.'],['She has her own chair now. And mine.'],['She watched the rain all day. So did I.'],['She knocked over one glass. She looked at me the whole time.'],['She taught the dog to sit.'],['She still does the trick you taught her. She tells people I taught her.']];
const RIV=[['Duchess Fluffington'],['Sir Meowsalot'],['Princess Sardine'],['Madame Whiskers'],['Baron von Purr'],['Cleocatra'],['Kitty Pawstar'],['Colonel Mittens'],['Miss Hairball']],RC=[11,8,16,2,9,10,13,0,18];
return{COATS,SOUL,NAMES,WEAR,TOYS,FOOD,TRICKS,CUPS,FINDS,FAMS,POST,RIV,RC}})();
