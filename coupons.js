// ===== EDIT ME =====
// Per coupon you can add:  img:"photos/name.jpg"  (photo on the ticket)  and  reveal:"scratch" | "tear" | "stamp"  (leave out reveal for random)
// lockUntil:"2027-01-19" keeps a coupon locked (with a countdown) until that date.
const CONFIG={topic:"sistashly-super-secret-topic-ikme12",to:"Ñañi",from:"Nanata"};
const W=["This weekend","Next weekend","After school","Surprise me"];
const CR=["All in one week","One a week","Whenever we feel like it"];
const COUPONS=[
{id:"ramen",ic:"🍜",cat:"Food Date",title:"Ramen Night at Home",tag:"Broth, noodles, soft eggs. Your toppings.",desc:"We make ramen from scratch together, with a printed menu, candles and your favorite playlist. You choose the toppings and the spice level.",opts:["Tonkotsu","Spicy miso","Shoyu","Surprise me"]},
{id:"crawl",ic:"🥢",cat:"Food Date",title:"Ramen Crawl",tag:"A few bowls, one scorecard.",desc:"We try 3 or 4 ramen spots, all in one week or one a week, whatever suits us. Every bowl gets scored on the rating sheet and the best one wins.",opts:CR},
{id:"market",ic:"🛒",cat:"Food Date",title:"Asian Supermarket Hunt",tag:"New snacks only. Zero rules.",desc:"We explore an Asian supermarket and pick snacks, drinks and instant noodles you have never tried. Then we taste and rank them at home."},
{id:"boba",ic:"🧋",cat:"Food Date",title:"Bubble Tea Date",tag:"You pick my order. I pick yours.",desc:"We swap: you choose what I drink and I choose what you drink. Then we taste each other's and rate the picks.",opts:["This weekend","After school","Surprise me"]},
{id:"snack",ic:"📦",cat:"Food Date",title:"Snack Box Unboxing",tag:"A mystery box of snacks.",desc:"A box of snacks and drinks from around the world. You open it and rank your favorites."},
{id:"taste",ic:"🍡",cat:"Food Date",title:"World Taste Test",tag:"Score everything. Crown a winner.",desc:"A tasting night with a chart of snacks, sweets and drinks from different countries. We score each one on taste, texture and surprise."},
{id:"coffee",ic:"☕",cat:"Food Date",title:"Coffee Crawl",tag:"A few cafes, one very serious ranking.",desc:"We visit 3 or 4 cafes, all in one week or one a week. You pick the first stop, and we score the coffee, the vibe and the pastry.",opts:CR},
{id:"gallery",ic:"🖼️",cat:"Art Date",title:"Museum & Gallery Day",tag:"You pick the exhibit.",desc:"We go to any museum or gallery you choose and take our time. A coffee or a bubble tea afterward is on me."},
{id:"sketch",ic:"✏️",cat:"Art Date",title:"Sketchbook Museum Challenge",tag:"One artwork. Twenty minutes.",desc:"We bring sketchbooks, choose a single piece and draw it for 20 minutes. Then we show each other what we made."},
{id:"paint",ic:"🎨",cat:"Art Date",title:"Paint & Sip (Mocktails)",tag:"Canvases, brushes, fancy drinks.",desc:"A paint night with mocktails, music and two canvases.",opts:["Landscape","Portrait","Free paint","Surprise me"]},
{id:"anime",ic:"📺",cat:"Cozy Date",title:"Anime Marathon",tag:"Blankets, snacks, your pick.",desc:"A cozy evening on the couch with your favorite series. You choose what we watch, I bring the snacks, and we settle in for as long as we feel like.",opts:["A new series","A movie","Your favorite","Surprise me"]},
{id:"spa",ic:"🧖",cat:"Cozy Date",title:"Spa Night",tag:"Face masks, tea or coffee, a good playlist.",desc:"A full spa evening with face masks, a foot soak, tea or coffee and your favorite music. All the products are on me."},
{id:"escape",ic:"🗝️",cat:"Fun Date",title:"Escape Room",tag:"Lock us in. We'll get out.",desc:"You pick the theme and we try an escape room together. Winning is a bonus, and snacks after are guaranteed."},
{id:"makeup",ic:"💄",cat:"Beauty",title:"Makeup Bag Edition",tag:"Lipgloss, mascara, eyeliner and a surprise.",desc:"You choose a lipgloss, a mascara and an eyeliner, and I pick a random surprise product to go with them. I will set the limits before we go."},
{id:"ecuador",ic:"🍨",cat:"Quito Quest",title:"Ecuador Taste Chart",tag:"Helado de paila, quimbolitos, humitas.",desc:"A tasting chart of Ecuadorian classics, including bizcochos and more. We try them all and score each one.",valid:"Valid in Ecuador",opts:["Early in the trip","Mid-trip","Last day","Let's feel it out"]},
{id:"quito",ic:"⛪",cat:"Quito Quest",title:"Quito Centro Scavenger Hunt",tag:"Plazas, churches, hidden corners.",desc:"A printed hunt through the historic center with 10 finds and bonus points. We go slowly because of the altitude, and the winner picks dinner.",valid:"Valid in Quito · Dec 25",opts:["Morning","Afternoon","Let's feel it out"]},
{id:"rastro",ic:"🧺",cat:"Madrid Quest",title:"El Rastro Flea Market",tag:"A thrift budget. Find the weirdest thing.",desc:"A Sunday at El Rastro with a small budget. We each look for the best find and the weirdest object, then vote.",valid:"Valid in Madrid · on a Sunday",opts:["This Sunday","A holiday Sunday","Surprise me"]},
{id:"art",ic:"🖼️",cat:"Big Gift",title:"Your Art, Printed for Real",tag:"A framed print and custom stickers.",desc:"A high quality framed print and a set of stickers made from your own drawings. You choose the pieces and I take care of the printing.",reveal:"scratch",opts:["Pick the pieces together","I'll send you my favorites","Surprise me with my best"]},
{id:"double",ic:"✨",cat:"Power-up",title:"Double Any Coupon",tag:"Two for the price of one.",desc:"Use this with any other coupon and it happens twice. Just tell me which one in the note.",opts:[],reveal:"stamp",note:"Which coupon do you want doubled?"},
{id:"birthday",ic:"🎁",cat:"Top Secret",title:"???",tag:"Not a word.",desc:"Keep the day free. Everything else is a secret.",valid:"Valid only on Jan 19, 2027",lockUntil:"2027-01-19",opts:[],reveal:"scratch"}
];
COUPONS.forEach((c,i)=>{c.n=i+1;c.valid=c.valid||"Valid any time";if(c.opts===undefined)c.opts=W;});
const TOTAL=COUPONS.filter(c=>!c.final).length;
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
