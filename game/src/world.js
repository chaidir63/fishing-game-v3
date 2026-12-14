export const spots=[
 {name:'Willow Bend',water:'#397c78',depth:'SHALLOWS · 2–6 FT',time:'DAWN / DUSK',species:['Largemouth bass','Bluegill','Yellow perch'],x:175,y:190},
 {name:'Glasswater Pool',water:'#397c8e',depth:'CLEAR POOL · 8–18 FT',time:'MORNING',species:['Rainbow trout','Black crappie','Golden koi'],x:400,y:134},
 {name:'Reedbed Run',water:'#567e68',depth:'WEED EDGE · 3–9 FT',time:'MORNING / DUSK',species:['Northern pike','Yellow perch','Largemouth bass'],x:624,y:206},
 {name:'Old Mill Drop',water:'#35586b',depth:'CHANNEL · 18–34 FT',time:'MIDDAY / NIGHT',species:['Catfish','Walleye','Black crappie'],x:850,y:146},
 {name:'Moonstone Cove',water:'#434d70',depth:'DEEP COVE · 12–26 FT',time:'DUSK / NIGHT',species:['Walleye','Catfish','Golden koi'],x:1060,y:202}
];
export const fish=[
 {name:'Largemouth bass',short:'BASS',weight:[1.4,8.5],value:8,color:'#8c9a55',mark:'#485c3d',shape:'bass',bait:['Minnow','Crankbait'],time:['dawn','morning','dusk']},
 {name:'Rainbow trout',short:'TROUT',weight:[.8,5.2],value:11,color:'#c1a878',mark:'#e17b82',shape:'trout',bait:['Fly','Worm'],time:['morning','midday']},
 {name:'Catfish',short:'CATFISH',weight:[2,18],value:10,color:'#737d70',mark:'#44565a',shape:'catfish',bait:['Worm','Minnow'],time:['night','midday']},
 {name:'Northern pike',short:'PIKE',weight:[3,15],value:12,color:'#9ea676',mark:'#516246',shape:'pike',bait:['Minnow','Crankbait'],time:['morning','dusk']},
 {name:'Yellow perch',short:'PERCH',weight:[.4,3.4],value:6,color:'#c4ad61',mark:'#473f30',shape:'perch',bait:['Worm','Fly'],time:['dawn','morning','midday']},
 {name:'Bluegill',short:'BLUEGILL',weight:[.2,1.8],value:5,color:'#7594a0',mark:'#ce9b54',shape:'bluegill',bait:['Worm','Fly'],time:['dawn','midday']},
 {name:'Walleye',short:'WALLEYE',weight:[1.5,12],value:13,color:'#8c906b',mark:'#414b43',shape:'walleye',bait:['Minnow','Crankbait'],time:['dusk','night']},
 {name:'Black crappie',short:'CRAPPIE',weight:[.4,4],value:8,color:'#757d78',mark:'#293b3b',shape:'crappie',bait:['Minnow','Fly'],time:['morning','dusk']},
 {name:'Golden koi',short:'GOLDEN KOI',weight:[2,10],value:35,color:'#e9a856',mark:'#fff0b3',shape:'koi',bait:['Fly','Worm'],time:['dawn','night'],rare:true}
];
export const rods=[{name:'Willow Pole',price:0,range:185,pull:1.0,desc:'A patient start.'},{name:'Fiberglass',price:45,range:245,pull:1.3,desc:'More reach, steadier pull.'},{name:'Split Cane',price:110,range:310,pull:1.65,desc:'Long casts. Strong backbone.'}];
export const baits=['Worm','Minnow','Fly','Crankbait'];
export const phases=['dawn','morning','midday','dusk','night'];
export function phaseAt(dayMinute){return phases[Math.min(4,Math.floor(dayMinute/144))]}
