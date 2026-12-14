import { spots, fish, rods, baits } from './world.js';
import { drawFish } from './fish-art.js';

export function text(c, value, x, y, size = 12, color = '#283f42', weight = '', family = 'sans-serif') {
  c.fillStyle = color; c.font = weight + ' ' + size + 'px ' + family; c.fillText(value, x, y);
}
function rule(c, x, y, w, color = '#cfcbb0') { c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke(); }
function button(c,g,x,y,w,h,label,action,arg,active=false) {
  c.fillStyle=active?'#d7b675':'#e3e1c8';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
  text(c,label,x+10,y+h*.64,10,active?'#233d3e':'#425852','bold');
  g.buttons.push({x,y,w,h,action,arg});
}
function paper(c,x,y,w,h) {
  c.fillStyle='#153c4350';c.beginPath();c.roundRect(x+4,y+5,w,h,8);c.fill();
  c.fillStyle='#f1ecd6';c.beginPath();c.roundRect(x,y,w,h,8);c.fill();
  c.strokeStyle='#f9f4df';c.lineWidth=1;c.stroke();
}
export function drawInterface(c,g) {
  g.buttons=[];
  c.fillStyle='#15383e';c.fillRect(0,0,1280,43);c.fillStyle='#e3c68c';c.fillRect(22,13,3,17);
  text(c,'STILLWATER',36,28,18,'#f6edcf','','Georgia');
  text(c,'A FISHING DAY',197,27,9,'#a8c1b5','bold');
  rule(c,307,12,1,'#496366');
  text(c,spots[g.spot].name,327,27,12,'#e5e9d3');
  const min=Math.floor(300+g.minute*1.5),hr=Math.floor(min/60)%24,mm=String(min%60).padStart(2,'0');
  text(c,'DAY '+String(g.day).padStart(2,'0')+'   /   '+String(hr).padStart(2,'0')+':'+mm+'   '+g.phase.toUpperCase(),621,27,10,'#c0d0bf','bold');
  button(c,g,895,9,78,25,'A  ATLAS','atlas',null,g.atlas);
  button(c,g,981,9,85,25,'S  TACKLE','shop',null,g.shop);
  button(c,g,1074,9,74,25,'T  WAIT','wait');
  text(c,'◈ '+g.coins,1171,28,16,'#e6c98b','bold');
  c.fillStyle='#173940';c.fillRect(0,691,1280,29);
  text(c,'CREEL  '+String(g.catchCount).padStart(2,'0'),23,710,11,'#eddbac','bold');
  text(c,'DAY’S WORTH  '+g.creel.reduce((n,f)=>n+f.value,0)+' COINS',130,710,10,'#bdcdbb');
  if(g.lastCatch) text(c,'LAST  '+g.lastCatch.fish.name+' · '+g.lastCatch.weight.toFixed(1)+' lb',361,710,10,'#bdcdbb');
  text(c,rods[g.rod].name.toUpperCase()+'   /   '+baits[g.bait].toUpperCase(),793,710,10,'#e6dfc3');
  text(c,'9 SPECIES · 5 WATERS',1114,710,9,'#a8c2b4');
  if(g.atlas) drawAtlas(c,g); else if(g.shop) drawTackle(c,g); else drawFieldNotes(c,g);
  if(g.state==='fight')drawTension(c,g);
}
function drawFieldNotes(c,g) {
  const landed=g.state==='landed',fight=g.state==='fight';
  paper(c,26,89,259,landed?523:fight?314:283);
  text(c,landed?'THE DAY’S JOURNAL':'FIELD NOTES / '+String(g.spot+1).padStart(2,'0'),45,114,9,'#727d69','bold');
  text(c,landed?'A fine catch.':spots[g.spot].name,45,145,25,'#254645','','Georgia');
  rule(c,45,161,220);
  if(landed) {
    text(c,g.lastCatch.fish.name,45,190,17,'#2c4844','','Georgia');
    text(c,g.lastCatch.weight.toFixed(1)+' lb',45,230,34,'#2e514b','','Georgia');
    text(c,'+'+g.lastCatch.value+' COINS',168,226,11,'#8c6b2f','bold');
    text(c,'Personal best · entered in the creel',45,252,10,'#77816e');
    rule(c,45,270,220);text(c,'SPECIES JOURNAL',45,293,10,'#697b69','bold');
    fish.forEach((f,i)=>{
      const yy=320+i*23,caught=!!g.records[f.name];
      drawFish(c,f,63,yy-3,36,0,caught?1:.22);
      text(c,f.name,93,yy,10,caught?'#2e4e46':'#939d89');
      if(caught)text(c,'✓',249,yy,11,'#718b57','bold');
    });
    button(c,g,45,553,220,34,'CAST AGAIN  /  HOLD SPACE','cast');
  } else if(fight) {
    text(c,'ON THE LINE',45,185,9,'#8b773e','bold');
    text(c,g.fish.name,45,211,17,'#2a4842','','Georgia');
    text(c,'Follow the run',45,249,15,'#355952','bold');
    text(c,g.surge>0?'→  LEAN RIGHT':'←  LEAN LEFT',45,276,19,'#9c742f','bold');
    text(c,'← / → or move mouse to steer',45,300,10,'#788472');
    rule(c,45,317,220);
    text(c,'FISH ENERGY',45,341,9,'#6e7b66','bold');
    c.fillStyle='#d5d8bd';c.beginPath();c.roundRect(45,352,220,5,2);c.fill();c.fillStyle='#789978';c.beginPath();c.roundRect(45,352,Math.max(1,220*g.energy),5,2);c.fill();
    text(c,'Hold R / mouse to reel in the green.',45,382,10,'#496653');
  } else {
    text(c,spots[g.spot].depth,45,185,10,'#6c7965','bold');
    text(c,'BEST  '+spots[g.spot].time,45,207,9,'#8d743e','bold');
    text(c,'BAIT',45,240,9,'#75836d','bold');
    text(c,baits[g.bait],45,262,16,'#2d5147','','Georgia');
    text(c,'B to switch · S to buy a new tin',45,282,9,'#788472');
    button(c,g,45,304,220,34,g.state==='waiting'?'WATCH THE FLOAT':g.state==='bite'?'STRIKE  /  SPACE':'HOLD SPACE TO CAST','cast',null,g.state==='bite');
    text(c,'1–5 spots · A atlas · T wait an hour',45,357,9,'#75806b');
  }
  if(g.state==='charging') {
    const yy=417;
    text(c,'CAST POWER',40,yy,9,'#f4efda','bold');c.fillStyle='#234b4d';c.fillRect(40,yy+10,231,9);c.fillStyle='#e7c37e';c.fillRect(40,yy+10,231*g.castPower,9);c.fillStyle='#f8efc8';c.fillRect(238,yy+6,2,17);
    text(c,'↑ / ↓ aim · release to cast',40,yy+40,10,'#f3ecd3');
  }
  if(g.cueTime>0&&g.state!=='bite'&&g.state!=='charging') {
    const yy=landed?637:fight?443:413;
    const words=g.cue.match(/.{1,32}(?:\s|$)/g)||[g.cue];
    words.slice(0,2).forEach((s,i)=>text(c,s.trim(),31,yy+i*16,10,'#e9ead3','bold'));
  }
}
function drawAtlas(c,g) {
  paper(c,24,76,330,587);
  text(c,'THE STILLWATER',44,105,9,'#8e7e51','bold');text(c,'Lake atlas',44,137,29,'#2e5149','','Georgia');
  text(c,'Five waters. A different hour for each.',44,160,11,'#7a8770');
  spots.forEach((s,i)=>{
    const y=177+i*87; c.fillStyle=i===g.spot?'#dfe3c7':'#e9e8d1';c.beginPath();c.roundRect(37,y,304,78,5);c.fill();
    text(c,String(i+1).padStart(2,'0'),48,y+24,11,'#967c40','bold');
    text(c,s.name,76,y+24,17,'#2d5048','','Georgia');
    text(c,s.depth+'  /  '+s.time,48,y+43,8,'#79846d','bold');
    text(c,s.species.join(' · '),48,y+62,9,'#4f6855');
    g.buttons.push({x:37,y,w:304,h:78,action:'spot',arg:i});
  });
  text(c,'CLICK A WATER TO TRAVEL  ·  A TO CLOSE',44,640,9,'#8a805f','bold');
}
function drawTackle(c,g) {
  paper(c,24,76,330,587);text(c,'THE DOCKSIDE',44,105,9,'#8e7e51','bold');text(c,'Tackle shed',44,137,29,'#2e5149','','Georgia');
  text(c,'A longer cast. A little more backbone.',44,160,11,'#7a8770');
  rods.forEach((r,i)=>{
    let y=178+i*91;c.fillStyle=i===g.rod?'#dfe3c7':'#e9e8d1';c.beginPath();c.roundRect(37,y,304,80,5);c.fill();
    text(c,r.name,49,y+24,17,'#2e5149','','Georgia');
    text(c,r.range+' ft  /  '+r.pull.toFixed(2)+'× PULL',49,y+45,9,'#79846d','bold');
    text(c,r.desc,49,y+65,9,'#79846d');
    button(c,g,248,y+13,80,28,i===g.rod?'EQUIPPED':i<g.rod?'OWNED':r.price+' ◈','rod',i,i===g.rod);
  });
  text(c,'BAIT TINS',44,482,11,'#52715a','bold');text(c,'12 ◈ each · refill forever',155,482,10,'#8b805f');
  baits.forEach((b,i)=>button(c,g,39+(i%2)*153,497+Math.floor(i/2)*43,145,34,b+(g.baitOwned[i]?' ✓':' 12 ◈'),'bait',i,g.bait===i));
  text(c,'Worm · perch, bluegill, catfish',44,603,10,'#79846d');text(c,'Minnow · bass, pike, walleye',44,623,10,'#79846d');text(c,'Fly · trout, koi   /   Crankbait · predators',44,643,9,'#79846d');
}
function drawTension(c,g) {
  const x=1231,y=264,h=267;
  c.fillStyle='#173b42dc';c.beginPath();c.roundRect(x-17,y-35,37,h+70,14);c.fill();
  c.fillStyle='#ceaf70';c.beginPath();c.roundRect(x-3,y,6,h,3);c.fill();
  c.fillStyle='#86b792';c.beginPath();c.roundRect(x-6,y+h*.25,12,h*.43,4);c.fill();
  const indicator=y+h*(1-g.tension);
  c.fillStyle=g.tension>.83?'#f0a17d':'#fff0cb';c.beginPath();c.moveTo(x-14,indicator);c.lineTo(x+9,indicator-5);c.lineTo(x+9,indicator+5);c.closePath();c.fill();
  text(c,'+',x-3,y-15,12,'#e5d7b6');text(c,'−',x-3,y+h+25,12,'#e5d7b6');
  c.save();c.translate(x-30,y+h/2);c.rotate(-Math.PI/2);c.textAlign='center';text(c,'LINE TENSION',0,0,9,'#e5e9cf','bold');c.textAlign='left';c.restore();
  const cue=g.tension>.83?'EASE OFF':g.tension<.17?'REEL!':'SWEET SPOT';
  c.textAlign='right';text(c,cue,x-29,y+h+5,9,g.tension>.83?'#ffbf98':'#d4e5bd','bold');c.textAlign='left';
}
