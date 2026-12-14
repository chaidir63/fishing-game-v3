export function drawFish(c, species, x, y, length = 160, angle = 0, alpha = 1) {
  const kind = species.shape, disc = kind === 'bluegill' || kind === 'crappie';
  const deep = disc ? 34 : kind === 'pike' ? 16 : kind === 'catfish' ? 24 : 25;
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(length / 160, length / 160); c.globalAlpha *= alpha;
  const base = species.color, dark = species.mark;
  c.fillStyle = base; c.strokeStyle = '#253b38'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(-53, 0); c.lineTo(-85, -24); c.quadraticCurveTo(-72, -2, -84, 22); c.lineTo(-53, 4); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = dark; c.globalAlpha *= .55;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-55, 1); c.lineTo(-78, -18 + i * 6); c.stroke(); }
  c.globalAlpha /= .55;
  // Translucent spiny dorsal and lower fins.
  c.fillStyle = base; c.strokeStyle = dark; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(-35, -deep * .8);
  for (let i = 0; i < 7; i++) c.lineTo(-29 + i * 8, -deep - (i % 2 ? 14 : 20) + Math.abs(3 - i) * 3);
  c.lineTo(31, -deep * .6); c.closePath(); c.fill(); c.stroke();
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-28 + i * 9, -deep + 2); c.lineTo(-24 + i * 8, -deep - 9); c.stroke(); }
  c.beginPath(); c.moveTo(-26, deep * .65); c.quadraticCurveTo(-10, deep + 22, 10, deep + 10); c.lineTo(9, deep * .7); c.fill(); c.stroke();
  const grad = c.createLinearGradient(0, -deep, 0, deep);
  grad.addColorStop(0, dark); grad.addColorStop(.34, base); grad.addColorStop(.72, base); grad.addColorStop(1, '#ece1b9');
  c.fillStyle = grad; c.strokeStyle = '#2f4540'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(-61, 0); c.bezierCurveTo(-39, -deep * .9, 13, -deep * 1.45, 47, -deep * .48);
  if (kind === 'pike') { c.lineTo(78, -4); c.lineTo(79, 3); c.lineTo(55, 7); }
  else { c.quadraticCurveTo(61, -5, 65, 2); c.quadraticCurveTo(58, 7, 49, 8); }
  c.bezierCurveTo(17, deep * 1.25, -32, deep * 1.05, -61, 0); c.closePath(); c.fill(); c.stroke();
  if (kind === 'bass') {
    c.fillStyle = dark; c.globalAlpha *= .82; c.beginPath(); c.moveTo(-52, -2);
    for (let i = 0; i < 14; i++) c.lineTo(-48 + i * 7, (i % 2 ? -1 : -5) + Math.sin(i) * 2);
    c.lineTo(45, 1); c.lineTo(22, 7); c.lineTo(-36, 6); c.closePath(); c.fill(); c.globalAlpha /= .82;
    c.fillStyle = '#cad0a5'; c.strokeStyle = '#435c41'; c.beginPath(); c.moveTo(43, 4); c.lineTo(64, 1); c.lineTo(59, 12); c.quadraticCurveTo(43, 15, 35, 7); c.fill(); c.stroke();
    c.fillStyle = '#3a4538'; c.beginPath(); c.moveTo(47, 4); c.lineTo(66, 0); c.lineTo(59, 8); c.closePath(); c.fill();
  } else if (kind === 'trout') {
    c.strokeStyle = '#d88796'; c.lineWidth = 7; c.beginPath(); c.moveTo(-49, 0); c.quadraticCurveTo(-5, -2, 40, 1); c.stroke();
    c.fillStyle = '#34473d';
    for (let i = 0; i < 42; i++) { const px = -42 + (i * 23 % 86), py = -17 + (i * 17 % 31); if (Math.abs(py) < deep * .82 - Math.abs(px) * .1) { c.beginPath(); c.ellipse(px, py, 1.25, 1.0, .4, 0, 7); c.fill(); } }
  } else if (kind === 'perch') {
    c.fillStyle = dark;
    for (let i = 0; i < 6; i++) { const px = -39 + i * 14; c.beginPath(); c.moveTo(px - 4, -deep + 5); c.quadraticCurveTo(px + 4, -2, px + 1, deep - 3); c.lineTo(px + 8, deep - 5); c.quadraticCurveTo(px + 10, -5, px + 2, -deep + 6); c.fill(); }
  } else if (kind === 'bluegill') {
    c.fillStyle = '#cc9c58'; c.beginPath(); c.ellipse(2, 13, 27, 16, 0, 0, 7); c.fill();
    c.strokeStyle = '#41747f'; c.lineWidth = 1.4;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-30 + i * 12, -20); c.quadraticCurveTo(-26 + i * 12, 0, -29 + i * 12, 23); c.stroke(); }
    c.fillStyle = '#152f37'; c.beginPath(); c.ellipse(28, -3, 6, 9, -.4, 0, 7); c.fill();
  } else if (kind === 'pike') {
    c.fillStyle = '#e5dcad';
    for (let i = 0; i < 28; i++) { c.beginPath(); c.ellipse(-43 + (i * 19 % 81), -10 + (i * 13 % 20), 3, 1.2, -.45, 0, 7); c.fill(); }
    c.strokeStyle = dark; c.beginPath(); c.moveTo(51, 2); c.lineTo(77, 1); c.stroke();
  } else if (kind === 'crappie') {
    c.fillStyle = dark;
    for (let i = 0; i < 67; i++) { const px = -42 + (i * 31 % 84), py = -27 + (i * 17 % 53); if (Math.abs(py) < 29 - Math.abs(px) * .15) { c.beginPath(); c.ellipse(px, py, 2.2, 1.7, i, 0, 7); c.fill(); } }
  } else if (kind === 'koi') {
    c.fillStyle = '#fff2be'; c.beginPath(); c.ellipse(-14, -9, 26, 7, -.1, 0, 7); c.fill();
    c.fillStyle = '#e5a145'; c.beginPath(); c.ellipse(22, 4, 15, 10, .2, 0, 7); c.fill();
  } else if (kind === 'walleye') {
    c.fillStyle = dark;
    for (let i = 0; i < 19; i++) { c.beginPath(); c.ellipse(-38 + (i * 21 % 70), -9 + (i * 13 % 19), 2, 1.5, 0, 0, 7); c.fill(); }
  }
  // Fine scales read as a soft texture instead of a grid.
  c.strokeStyle = '#fff4d0'; c.globalAlpha *= .2; c.lineWidth = .6;
  if (!['catfish','trout'].includes(kind)) for (let i = 0; i < 35; i++) { const px = -37 + (i % 10) * 7, py = -10 + Math.floor(i / 10) * 7; c.beginPath(); c.arc(px, py, 3, -.5, 1.2); c.stroke(); }
  c.globalAlpha /= .2;
  c.strokeStyle = '#4c6150'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(31, -deep * .64); c.quadraticCurveTo(16, 1, 32, deep * .68); c.stroke();
  c.fillStyle = base; c.beginPath(); c.moveTo(18, 7); c.quadraticCurveTo(-2, 26, -11, 16); c.lineTo(10, 2); c.fill(); c.stroke();
  c.fillStyle = kind === 'walleye' ? '#fbf2cc' : '#dac780'; c.beginPath(); c.arc(46, -8, kind === 'walleye' ? 4.7 : 3.7, 0, 7); c.fill();
  c.fillStyle = '#132b2a'; c.beginPath(); c.arc(47, -8, 2.05, 0, 7); c.fill(); c.fillStyle = '#ffffed'; c.beginPath(); c.arc(48, -9, .8, 0, 7); c.fill();
  if (kind === 'catfish') {
    c.strokeStyle = '#b5baa4'; c.lineWidth = 1.4;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(55, 5 + i); c.quadraticCurveTo(80 + i * 5, 10 + i * 9, 76 + i * 9, 27 + i * 5); c.stroke(); }
    c.beginPath(); c.moveTo(50, -1); c.quadraticCurveTo(70, -19, 88, -12); c.stroke();
  }
  c.restore();
}
