import { spots } from './world.js';

function fillPath(c, color, points) {
  c.fillStyle = color; c.beginPath(); c.moveTo(...points[0]); for (const p of points.slice(1)) c.lineTo(...p); c.closePath(); c.fill();
}
function pine(c, x, y, height, color) {
  c.fillStyle = color; c.fillRect(x - height * .018, y - height * .8, height * .036, height * .83);
  for (let i = 0; i < 4; i++) {
    let yy = y - height + i * height * .19, ww = height * (.11 + i * .035);
    c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x - ww * .3, yy + height * .21, x - ww, yy + height * .31);
    c.quadraticCurveTo(x, yy + height * .28, x + ww, yy + height * .31); c.closePath(); c.fill();
  }
}
export function drawLandscape(c, g) {
  const night = g.phase === 'night', dusk = g.phase === 'dusk', dawn = g.phase === 'dawn';
  const sky = c.createLinearGradient(0, 42, 0, 302);
  sky.addColorStop(0, night ? '#64748f' : dusk ? '#aeacba' : '#b9dbdd');
  sky.addColorStop(1, night ? '#bac5c9' : dawn || dusk ? '#f6d8b0' : '#f1e6c8');
  c.fillStyle = sky; c.fillRect(0, 0, 1280, 720);
  c.fillStyle = night ? '#efe6d1' : '#fff3c7'; c.beginPath(); c.arc(1044, 117, night ? 23 : 35, 0, 7); c.fill();
  c.globalAlpha = .33; c.fillStyle = '#faffeb';
  for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(425 + i * 140, 110 + (i % 3) * 19, 64, 4, -.02, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  c.fillStyle = '#9bb4ae'; c.beginPath(); c.moveTo(0, 252); c.bezierCurveTo(180, 195, 222, 219, 372, 232); c.bezierCurveTo(550, 126, 618, 175, 761, 231); c.bezierCurveTo(960, 161, 1083, 169, 1280, 211); c.lineTo(1280, 304); c.lineTo(0, 304); c.fill();
  c.fillStyle = '#799e96'; c.beginPath(); c.moveTo(0, 275); c.bezierCurveTo(208, 195, 359, 252, 481, 272); c.bezierCurveTo(685, 207, 772, 235, 884, 275); c.bezierCurveTo(1019, 213, 1131, 220, 1280, 246); c.lineTo(1280, 315); c.lineTo(0, 315); c.fill();
  c.fillStyle = '#527d73'; c.beginPath(); c.moveTo(0, 301); c.bezierCurveTo(179, 237, 323, 270, 467, 294); c.bezierCurveTo(680, 277, 810, 298, 924, 280); c.bezierCurveTo(1089, 256, 1190, 265, 1280, 286); c.lineTo(1280, 322); c.lineTo(0, 322); c.fill();
  for (let i = 0; i < 47; i++) pine(c, 252 + i * 24, 298 + Math.sin(i * 1.17) * 8, 28 + (i * 13 % 32), i % 2 ? '#436c62' : '#4e776b');
  // A distant little boathouse gives the far shore a sense of scale.
  c.fillStyle = '#9d8b69'; c.fillRect(976, 271, 33, 20); fillPath(c, '#4b6059', [[970,271],[991,258],[1014,271]]);
  c.fillStyle = '#3d625d'; c.fillRect(985, 277, 11, 14); c.strokeStyle = '#365951'; c.lineWidth = 2; c.beginPath(); c.moveTo(1005,292); c.lineTo(1040,295); c.stroke();
  const water = c.createLinearGradient(0, 295, 0, 720);
  water.addColorStop(0, night ? '#7a929c' : '#90b5a6'); water.addColorStop(.23, spots[g.spot].water); water.addColorStop(1, '#214f5d');
  c.fillStyle = water; c.fillRect(0, 300, 1280, 420);
  // Reflections break into fine, horizontally stretched strokes.
  for (let i = 0; i < 150; i++) {
    const x = 276 + ((i * 71) % 1020), y = 302 + (i * 19 % 67);
    c.strokeStyle = i % 3 ? '#527f70' : '#b2c7a9'; c.globalAlpha = .20 - (y - 302) * .002;
    c.lineWidth = 1 + i % 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 9 + i % 35, y); c.stroke();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 19; i++) {
    const y = 320 + i * 14, width = 15 + i * 5;
    c.strokeStyle = '#eadbb5'; c.globalAlpha = .23 - i * .008; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(1040 - width + Math.sin(i) * 25, y); c.lineTo(1040 + width, y); c.stroke();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 75; i++) {
    const x = 342 + (i * 127 % 942), y = 364 + (i * 47 % 325), drift = Math.sin(g.clock * .7 + i) * 5;
    c.strokeStyle = i % 4 ? '#b7d4c4' : '#163f4f'; c.globalAlpha = i % 4 ? .13 : .15;
    c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + drift, y); c.quadraticCurveTo(x + 16 + drift, y + 1.5, x + 34 + i % 26 + drift, y - .5); c.stroke();
  }
  c.globalAlpha = 1;
  // Sheltered sandy bank. All drawers live on this side of the lake.
  c.fillStyle = '#b9b38a'; c.beginPath(); c.moveTo(0, 287); c.bezierCurveTo(187, 288, 191, 346, 271, 369); c.bezierCurveTo(322, 409, 224, 449, 285, 502); c.bezierCurveTo(341, 548, 427, 583, 449, 720); c.lineTo(0, 720); c.fill();
  c.fillStyle = '#cec39c'; c.beginPath(); c.moveTo(0, 347); c.bezierCurveTo(127, 359, 205, 394, 190, 450); c.bezierCurveTo(165, 532, 316, 539, 373, 720); c.lineTo(0,720); c.fill();
  c.strokeStyle = '#dbe0bd'; c.lineWidth = 2; c.beginPath(); c.moveTo(271,369); c.bezierCurveTo(322,409,224,449,285,502); c.bezierCurveTo(341,548,427,583,449,720); c.stroke();
  for (let i = 0; i < 44; i++) {
    const x = i * 67 % 257, y = 364 + (i * 39 % 330);
    c.fillStyle = i % 3 ? '#a79e7a' : '#dcd0ae'; c.beginPath(); c.ellipse(x, y, 1 + i % 3, 1, -.4, 0, 7); c.fill();
  }
  // Near-bank grasses, stones and lily pads.
  for (let i = 0; i < 16; i++) {
    const x = 66 + i * 11, y = 356 + i * 1.8;
    c.strokeStyle = i % 3 ? '#788b60' : '#536d50'; c.lineWidth = 2; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+10, y-28, x+4, y-42-i%3*12); c.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const x = 1122 + i * 21, y = 618 + i % 3 * 19;
    c.fillStyle = '#4f8070'; c.beginPath(); c.ellipse(x,y,18+i%3*3,6,0,0,6.1); c.lineTo(x,y); c.fill();
    c.strokeStyle = '#8ba789'; c.lineWidth = .8; c.beginPath(); c.moveTo(x,y); c.lineTo(x+14,y-3); c.stroke();
  }
  // Small far-off birds.
  c.strokeStyle = '#587e78'; c.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) { const x = 720+i*31, y = 111 + i%2*9; c.beginPath(); c.moveTo(x-6,y); c.quadraticCurveTo(x-2,y-3,x,y); c.quadraticCurveTo(x+3,y-3,x+7,y-1); c.stroke(); }
}
export function drawDock(c) {
  fillPath(c, '#314b46', [[205,463],[465,464],[486,540],[210,560]]);
  fillPath(c, '#4d5041', [[247,501],[260,500],[262,584],[250,586]]);
  fillPath(c, '#4d5041', [[441,511],[454,511],[456,565],[445,566]]);
  fillPath(c, '#8d7860', [[198,440],[439,427],[496,511],[217,541]]);
  for (let i = 0; i < 10; i++) {
    const t = i / 10, y = 440 + t * 99, left = 198 + t * 19, right = 439 + t * 57;
    c.strokeStyle = '#655f4d'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(left,y); c.lineTo(right,427+t*84); c.stroke();
    c.strokeStyle = '#b7a286'; c.lineWidth = .7; c.beginPath(); c.moveTo(left+8,y-2); c.lineTo(right-5,425+t*84); c.stroke();
  }
  c.strokeStyle = '#b7a489'; c.lineWidth = 2; c.beginPath(); c.moveTo(215,535); c.lineTo(487,506); c.stroke();
  c.fillStyle = '#554e3f'; c.beginPath(); c.ellipse(462,477,5,2,-.1,0,7); c.fill();
  // A creel and an enamel tea mug, tucked safely behind the angler.
  c.fillStyle = '#ae8959'; c.beginPath(); c.roundRect(258,453,43,29,6); c.fill(); c.strokeStyle='#715b40'; c.lineWidth=1;
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(261,458+i*4);c.lineTo(297,458+i*4);c.stroke();}
  c.beginPath();c.arc(279,453,14,Math.PI,Math.PI*2);c.stroke();
  c.fillStyle='#e5ddc3';c.fillRect(232,471,13,12);c.strokeStyle='#e5ddc3';c.lineWidth=2;c.beginPath();c.arc(247,477,4,-1.7,1.7);c.stroke();
}
export function drawForeground(c, g) {
  // A framing willow, kept at the very edge of the scene.
  c.strokeStyle = '#5b6650'; c.lineWidth = 15; c.beginPath(); c.moveTo(-11,402); c.bezierCurveTo(27,286,7,170,-22,64); c.stroke();
  c.lineWidth=6;c.beginPath();c.moveTo(2,203);c.quadraticCurveTo(65,140,154,171);c.stroke();
  for(let i=0;i<15;i++){
    const x=5+i*11,y=140+Math.sin(i*.19)*39;
    c.strokeStyle='#789064';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+25,y+52,x+12,y+91+i%3*12);c.stroke();
    for(let j=0;j<7;j++){c.fillStyle=j%2?'#6f875e':'#8fa16c';c.beginPath();c.ellipse(x+13+Math.sin(j)*6,y+19+j*11,3,9,.35,0,7);c.fill();}
  }
  for(let i=0;i<18;i++){
    const x=1182+i*7,y=694+Math.sin(i)*11;
    c.strokeStyle=i%3?'#385c4b':'#6d8059';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-12,y-47,x-8+Math.sin(i)*9,y-77-i%4*11);c.stroke();
    if(i%4===0){c.strokeStyle='#6b644a';c.lineWidth=5;c.beginPath();c.moveTo(x-7,y-86);c.lineTo(x-9,y-69);c.stroke();}
  }
}
