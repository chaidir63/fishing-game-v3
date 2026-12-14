import { createGame, update, startCharge, releaseCast, strike, buyRod, chooseBait, selectSpot, advance, say } from './fishing.js';
import { fish, spots } from './world.js';
import { draw } from './render.js';
const canvas=document.querySelector('#lake'),ctx=canvas.getContext('2d'),query=new URLSearchParams(location.search),seed=Number(query.get('seed')||173),g=createGame(seed),keys={},pointer={x:.5,y:.5,down:false};
let last=performance.now(),shot=query.get('shot'),input={lean:0,reel:false};
function stage(){
  if(!shot)return;
  g.minute=142;g.phase='morning';g.coins=74;g.catchCount=3;g.creel=[{name:'Yellow perch',value:7},{name:'Bluegill',value:5},{name:'Rainbow trout',value:22}];g.records={'Yellow perch':1.4,'Bluegill':.8,'Rainbow trout':2.1};
  if(shot==='fight'){g.state='fight';g.fish=fish[0];g.weight=5.8;g.tension=.58;g.energy=.46;g.progress=.54;g.fightClock=1.4;g.reeling=true;g.surge=1;g.target={x:852,y:457};g.fishX=852;g.fishY=457;g.lastCatch={fish:fish[1],weight:2.1,value:22};}
  else if(shot==='bite'){g.state='bite';g.fish=fish[0];g.biteClock=2;g.tension=.48;g.target={x:874,y:426};g.fishX=874;g.fishY=426;}
  else if(shot==='landed'){g.state='landed';g.fish=fish[2];g.lastCatch={fish:fish[2],weight:7.4,value:74};g.catchCount=4;g.coins=148;g.creel.push({name:'Catfish',weight:7.4,value:74});g.records['Catfish']=7.4;}
  else if(shot==='atlas'){g.atlas=true;g.state='idle';g.spot=1;}
  g.phase='morning';
}
stage();function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';}
addEventListener('resize',resize);resize();
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(!shot)update(g,dt,input);draw(ctx,innerWidth,innerHeight,g);requestAnimationFrame(frame);}requestAnimationFrame(frame);
function aimFromPointer(){const r=canvas.getBoundingClientRect();pointer.x=(pointer.x-r.left)/r.width*1280;pointer.y=(pointer.y-r.top)/r.height*720;}
function keydown(e){keys[e.key]=true;if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();if(e.repeat)return;const k=e.key.toLowerCase();
 if(e.key===' '){if(g.state==='bite')strike(g);else startCharge(g);}
 else if(k==='a'){g.atlas=!g.atlas;g.shop=false;}
 else if(k==='s'){g.shop=!g.shop;g.atlas=false;}
 else if(k==='t')advance(g);
 else if(k==='r'&&g.state==='fight')input.reel=true;
 else if(k==='b'){let n=(g.bait+1)%4;while(!g.baitOwned[n])n=(n+1)%4;g.bait=n;say(g,'Bait changed to '+['Worm','Minnow','Fly','Crankbait'][n]);}
 else if(e.key>='1'&&e.key<='5'){const n=Number(e.key)-1;if(g.atlas)selectSpot(g,n);else if(g.shop)buyRod(g,n);else if(g.state==='idle')selectSpot(g,n);}
 else if((e.key==='ArrowUp'||e.key==='ArrowDown')&&g.state==='charging')g.castAim=Math.max(0,Math.min(1,g.castAim+(e.key==='ArrowUp'?-.08:.08)));}
function keyup(e){keys[e.key]=false;if(e.key===' '&&g.state==='charging')releaseCast(g);if(e.key.toLowerCase()==='r')input.reel=false;}
addEventListener('keydown',keydown);addEventListener('keyup',keyup);
canvas.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;aimFromPointer();if(pointer.down&&g.state==='fight')input.lean=pointer.x<650?-1:1;});
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointer.down=true;pointer.x=e.clientX;pointer.y=e.clientY;aimFromPointer();
 const x=pointer.x,y=pointer.y,btn=(g.buttons||[]).find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
 if(btn){if(btn.action==='atlas'){g.atlas=!g.atlas;g.shop=false;}else if(btn.action==='shop'){g.shop=!g.shop;g.atlas=false;}else if(btn.action==='wait')advance(g);else if(btn.action==='spot')selectSpot(g,btn.arg);else if(btn.action==='rod')buyRod(g,btn.arg);else if(btn.action==='bait')chooseBait(g,btn.arg);else if(btn.action==='cast'){if(g.state==='bite')strike(g);else startCharge(g);}return;}
 if(g.state==='bite')strike(g);else if(g.state==='fight')input.reel=true;else startCharge(g);
});
canvas.addEventListener('pointerup',e=>{pointer.down=false;if(g.state==='charging')releaseCast(g);input.reel=false;input.lean=0;});
canvas.addEventListener('pointercancel',()=>{pointer.down=false;if(g.state==='charging')releaseCast(g);input.reel=false;input.lean=0;});
window.stillwater={game:g,startCharge,releaseCast,strike,buyRod,chooseBait,selectSpot,advance,update,fish,spots};
