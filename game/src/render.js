import { fish } from './world.js';
import { drawFish } from './fish-art.js';
import { drawLandscape, drawDock, drawForeground } from './landscape.js';
import { drawInterface, text } from './interface.js';
import { clamp } from './fishing.js';

function drawAngler(c,g) {
  // Boots, wool trousers and a weathered canvas jacket, with the rod held clear of the water.
  c.save();c.translate(0,g.fightClock?Math.sin(g.fightClock*5)*1.5:0);
  c.fillStyle='#273c39';c.beginPath();c.ellipse(365,478,54,11,-.08,0,7);c.fill();
  c.fillStyle='#323d3b';c.beginPath();c.moveTo(339,403);c.lineTo(385,402);c.lineTo(390,457);c.lineTo(371,467);c.lineTo(354,459);c.closePath();c.fill();
  c.fillStyle='#463d34';c.beginPath();c.roundRect(342,448,26,14,4);c.fill();c.beginPath();c.roundRect(372,449,25,14,4);c.fill();
  c.fillStyle='#8b6446';c.beginPath();c.moveTo(338,325);c.lineTo(383,321);c.lineTo(399,391);c.lineTo(386,410);c.lineTo(338,402);c.lineTo(329,367);c.closePath();c.fill();
  c.fillStyle='#ad8157';c.beginPath();c.moveTo(337,331);c.lineTo(360,341);c.lineTo(352,395);c.lineTo(334,392);c.closePath();c.fill();
  c.strokeStyle='#604b39';c.lineWidth=2;c.beginPath();c.moveTo(365,345);c.lineTo(376,393);c.stroke();
  c.fillStyle='#d5b18a';c.beginPath();c.ellipse(361,303,17,22,.06,0,7);c.fill();
  c.fillStyle='#343e39';c.beginPath();c.ellipse(360,292,22,10,-.07,Math.PI,7);c.fill();c.fillRect(340,291,41,5);
  c.fillStyle='#d2ad83';c.beginPath();c.ellipse(347,350,9,7,-.5,0,7);c.ellipse(389,335,8,7,.5,0,7);c.fill();
  const tipX=g.state==='fight'?675:668,tipY=g.state==='fight'?177:193;
  c.strokeStyle='#7b5335';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(381,347);c.quadraticCurveTo(467,251,tipX,tipY);c.stroke();
  c.strokeStyle='#bc9561';c.lineWidth=2;c.beginPath();c.moveTo(378,344);c.quadraticCurveTo(470,249,tipX,tipY);c.stroke();
  c.fillStyle='#364b48';c.beginPath();c.arc(422,303,9,0,7);c.fill();c.strokeStyle='#d0b078';c.lineWidth=2;c.beginPath();c.arc(422,303,6,0,7);c.stroke();
  c.restore();
}
function drawCastMeter(c,g) {
  if(g.state!=='charging')return;
  c.fillStyle='#123b43e8';c.beginPath();c.roundRect(405,582,430,69,8);c.fill();
  text(c,'CAST POWER',427,605,9,'#f1ebd4','bold');
  c.fillStyle='#56736b';c.beginPath();c.roundRect(427,616,382,12,6);c.fill();
  c.fillStyle='#e2b96f';c.beginPath();c.roundRect(427,616,382*g.castPower,12,6);c.fill();
  c.fillStyle='#fff1ce';c.fillRect(427+382*.78,611,2,22);
  text(c,'↑ / ↓ TO AIM',427,645,8,'#e4e5cd');text(c,'RELEASE FOR DISTANCE',684,645,8,'#e4e5cd');
}
function drawFishing(c,g) {
  if(!['casting','waiting','bite','fight'].includes(g.state))return;
  const sx=668,sy=177;
  if(g.state==='casting'){
    const t=clamp(g.castClock/.65,0,1),x=sx+(g.target.x-sx)*t,y=sy+(g.target.y-sy)*t-45*Math.sin(t*Math.PI);
    c.strokeStyle='#eee0b4';c.lineWidth=1.2;c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo((sx+x)/2,Math.min(sy,y)-27,x,y);c.stroke();
    c.fillStyle='#b66f56';c.beginPath();c.arc(x,y,5,0,7);c.fill();return;
  }
  const px=g.state==='fight'?g.fishX:g.target.x,py=g.state==='fight'?g.fishY:g.target.y;
  const bite=g.state==='bite',submerged=bite||g.state==='fight';
  c.strokeStyle=g.state==='fight'&&g.tension>.8?'#f1a58b':'#f5e9c9';c.lineWidth=1.35;c.beginPath();c.moveTo(sx,sy);c.bezierCurveTo(765,sy+24,px-100,py-49,px,py+(bite?13:0));c.stroke();
  if(g.state==='waiting'||bite){
    if(bite){c.strokeStyle='#fff2cf';c.lineWidth=2;c.beginPath();c.ellipse(px,py+11,25,5,0,0,7);c.stroke();for(let i=0;i<3;i++){c.strokeStyle='rgba(255,244,207,'+(.75-i*.17)+')';c.lineWidth=2;c.beginPath();c.ellipse(px,py+5,35+i*15,12+i*5,0,0,7);c.stroke();}}
    c.fillStyle='#f4ead1';c.beginPath();c.ellipse(px,py+(bite?0:11),5,13,0,0,7);c.fill();c.fillStyle='#c77459';c.beginPath();c.ellipse(px,py+(bite?-9:2),4,6,0,0,7);c.fill();
    if(bite){drawFish(c,fish[0],px-8,py+30,93,.13,.46);c.fillStyle='rgba(16,47,51,.9)';c.beginPath();c.roundRect(px+21,py-67,109,29,14);c.fill();text(c,'STRIKE!',px+38,py-47,12,'#fff0ca','bold');}
    return;
  }
  c.fillStyle='rgba(17,48,55,.25)';c.beginPath();c.ellipse(px,py+13,58,10,-.04,0,7);c.fill();
  for(let i=0;i<6;i++){const x=px-28+i*12,y=py+9+Math.sin(g.fightClock*3+i)*5;c.fillStyle='rgba(240,239,218,'+(0.65-i*.08)+')';c.beginPath();c.ellipse(x,y,5+i%2*3,2,0,0,7);c.fill();}
  const fishAngle=.15*Math.sin(g.fightClock*3)+(g.surge>0?-.14:.14);
  c.save();c.translate(px,py-4);c.rotate(fishAngle);c.scale(1+.12*Math.sin(g.fightClock*7),1-.1*Math.sin(g.fightClock*7));drawFish(c,g.fish||fish[0],0,0,clamp(133+g.weight*2,120,175),0,1);c.restore();
  c.fillStyle='#fff0c9';c.beginPath();c.roundRect(px+77,py-39,76,25,12);c.fill();text(c,g.weight.toFixed(1)+' lb',px+87,py-22,11,'#304d46','bold');
}
function drawParticles(c,g) {
  for(const p of g.particles){const t=p.age/p.life,alpha=1-t;c.globalAlpha=alpha;c.fillStyle=p.kind==='gold'?'#ffe7a0':'#f2f0d5';c.beginPath();c.arc(p.x,p.y,p.size*(1-t*.55),0,7);c.fill();}
  c.globalAlpha=1;
  for(const p of g.pops){let t=p.age/p.life,scale=t<.15?1+Math.sin(t/.15*Math.PI)*.22:t>.8?(1-t)/.2:1;c.save();c.translate(p.x,p.y-t*23);c.scale(scale,scale);text(c,p.text,0,0,15,'#fff0b7','bold');c.restore();}
}
function drawCatchFocus(c,g) {
  if(g.state!=='landed')return;
  const t=Math.min(1,g.landedTime/.4),ease=1-Math.pow(1-t,3),x=370+(1-ease)*-16,y=326-(1-ease)*18;
  c.fillStyle='rgba(18,47,50,.30)';c.beginPath();c.ellipse(378,481,67,15,0,0,7);c.fill();
  c.strokeStyle='#ceb77d';c.lineWidth=3;c.beginPath();c.ellipse(378,467,60,13,0,0,7);c.stroke();
  for(let i=0;i<g.lastCatch.fish.name.length%5+4;i++){const px=348+i*13,py=466-Math.sin(i*1.7)*7;c.strokeStyle='#ac9870';c.lineWidth=1;c.beginPath();c.moveTo(px,453);c.lineTo(px,py);c.stroke();}
  c.save();c.translate(x,y);c.scale(1+.06*Math.sin(g.landedTime*8)*Math.exp(-g.landedTime),1-.05*Math.sin(g.landedTime*8)*Math.exp(-g.landedTime));drawFish(c,g.lastCatch.fish,0,0,190,0,1);c.restore();
  c.fillStyle='rgba(20,51,54,.9)';c.beginPath();c.roundRect(310,220,200,41,20);c.fill();text(c,'LANDED · '+g.lastCatch.fish.name,328,246,12,'#fff0c7','bold');
}
export function draw(c,w,h,g) {
  const dpr=Math.min(devicePixelRatio||1,2),s=Math.max(w/1280,h/720),ox=(w-1280*s)/2,oy=(h-720*s)/2;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.setTransform(dpr*s,0,0,dpr*s,dpr*ox,dpr*oy);
  c.save();
  if(g.shake>0){const q=g.shake*11;c.translate((Math.random()-.5)*q,(Math.random()-.5)*q);}
  drawLandscape(c,g);drawDock(c);drawForeground(c,g);drawAngler(c,g);drawFishing(c,g);drawParticles(c,g);drawCatchFocus(c,g);drawCastMeter(c,g);
  if(g.flash>0){c.fillStyle='rgba(255,245,211,'+Math.min(.32,g.flash)+')';c.fillRect(0,43,1280,648);}
  c.restore();drawInterface(c,g);
}
