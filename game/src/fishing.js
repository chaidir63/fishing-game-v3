import { spots, fish, rods, baits, phaseAt } from './world.js';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function createGame(seed = 173) {
  return { seed: seed >>> 0, spot: 0, rod: 0, bait: 0, baitOwned: [true, false, false, false], coins: 28,
    day: 1, minute: 89, phase: 'dawn', clock: 0, state: 'idle', catchCount: 0, creel: [], records: {},
    tension: .45, energy: 1, fish: null, weight: 0, castPower: .65, castAim: .5, charge: 0,
    target: {x: 835, y: 445}, fishX: 835, fishY: 445, biteClock: 0, fightClock: 0, progress: 0,
    lean: 0, reeling: false, surge: 1, surgeClock: 0, strain: 0, slack: 0, shop: false, atlas: false,
    cue: 'Hold to cast. Release to send it.', cueTime: 6, shake: 0, flash: 0, hitstop: 0,
    particles: [], pops: [], lastCatch: null, landedTime: 0, events: [], frozen: false };
}
export function random(g) { g.seed = (g.seed * 1664525 + 1013904223) >>> 0; return g.seed / 4294967296; }
export function say(g, text, time = 3) { g.cue = text; g.cueTime = time; }
export function burst(g, x, y, kind, count = 23) {
  for (let i = 0; i < count; i++) {
    const a = random(g) * Math.PI * 2, speed = 25 + random(g) * 110;
    g.particles.push({ x, y, vx: Math.cos(a) * speed, vy: -35 - Math.abs(Math.sin(a)) * speed,
      life: .7 + random(g) * .7, age: 0, kind, size: 1.5 + random(g) * 3 });
  }
}
function chooseFish(g) {
  const local = spots[g.spot].species.map(n => fish.find(f => f.name === n));
  const phase = phaseAt(g.minute), bait = baits[g.bait];
  const weights = local.map(f => (f.time.includes(phase) ? 4 : 1) * (f.bait.includes(bait) ? 5 : .7) * (f.rare ? .1 : 1));
  let pick = random(g) * weights.reduce((a, b) => a + b, 0);
  return local.find((f, i) => (pick -= weights[i]) < 0) || local[0];
}
export function startCharge(g) {
  if (!['idle', 'landed', 'lost'].includes(g.state) || g.atlas || g.shop) return;
  g.frozen = false; g.state = 'charging'; g.charge = 0; g.castPower = .12;
  say(g, 'Release at the gold notch for a long cast.');
}
export function releaseCast(g) {
  if (g.state !== 'charging') return;
  g.state = 'casting'; g.castClock = 0;
  const range = rods[g.rod].range;
  g.target = { x: 550 + range * (.4 + g.castPower * 1.25), y: 374 + g.castAim * 157 };
  g.target.x = clamp(g.target.x, 610, 1110);
  g.fishX = g.target.x; g.fishY = g.target.y;
  g.minute = (g.minute + 7) % 720;
  g.events.push('cast'); say(g, 'A clean cast. Watch the float.', 2);
}
export function strike(g) {
  if (g.state === 'waiting') { lose(g, 'Too soon. Let the float go under first.'); return; }
  if (g.state !== 'bite') return;
  g.frozen = false; g.state = 'fight'; g.fish = chooseFish(g);
  const [low, high] = g.fish.weight;
  g.weight = Math.round((low + (random(g) ** 1.7) * (high - low)) * 10) / 10;
  g.energy = 1; g.progress = .04; g.tension = .48; g.fightClock = 0; g.strain = 0; g.slack = 0;
  g.surge = random(g) > .5 ? 1 : -1; g.surgeClock = 1.8; g.hitstop = .11; g.flash = .55;
  g.shake = .12; g.reeling = false; g.events.push('strike');
  burst(g, g.fishX, g.fishY, 'water'); say(g, 'Hook set! Follow the run. Reel in the green.', 4);
}
export function cast(g) {
  if (g.state === 'bite' || g.state === 'waiting') strike(g);
  else { startCharge(g); g.castPower = .72; releaseCast(g); }
}
function lose(g, text) { g.state = 'lost'; g.reeling = false; g.events.push('lost'); say(g, text + ' Hold to cast again.', 5); }
export function land(g) {
  if (g.state !== 'fight') return;
  g.state = 'landed'; g.reeling = false; g.landedTime = 0; g.catchCount++;
  const value = Math.round(g.fish.value * g.weight);
  g.coins += value; g.creel.push({name: g.fish.name, weight: g.weight, value});
  g.records[g.fish.name] = Math.max(g.records[g.fish.name] || 0, g.weight);
  g.lastCatch = {fish: g.fish, weight: g.weight, value}; g.shake = .3;
  burst(g, 435, 473, 'water', 32); burst(g, 435, 414, 'gold', 24);
  g.pops.push({text: '+' + value + ' coins', x: 454, y: 387, age: 0, life: 2.5});
  g.events.push('landed'); say(g, 'A fine catch. Your creel and journal are updated.', 5);
}
export function update(g, dt, input = {}) {
  if (g.frozen) return;
  g.clock += dt; g.cueTime = Math.max(0, g.cueTime - dt); g.flash = Math.max(0, g.flash - dt);
  g.shake = Math.max(0, g.shake - dt); g.landedTime += dt;
  for (const p of g.particles) { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 95 * dt; }
  g.particles = g.particles.filter(p => p.age < p.life);
  for (const p of g.pops) p.age += dt;
  g.pops = g.pops.filter(p => p.age < p.life);
  if (g.hitstop > 0) { g.hitstop -= dt; return; }
  if (g.atlas || g.shop) return;
  g.minute += dt * 1.35;
  if (g.minute >= 720) { g.minute -= 720; g.day++; say(g, 'A new day at Stillwater. Your creel stays with you.', 5); }
  g.phase = phaseAt(g.minute);
  if (g.state === 'charging') { g.charge += dt; g.castPower = .15 + Math.abs(Math.sin(g.charge * 1.5)) * .85; }
  if (g.state === 'casting') {
    g.castClock += dt;
    if (g.castClock >= .65) {
      g.state = 'waiting';
      const active = spots[g.spot].time.toLowerCase().includes(g.phase);
      g.biteClock = (active ? 3.2 : 6) + random(g) * (active ? 4 : 7);
      burst(g, g.target.x, g.target.y, 'water', 12);
    }
  } else if (g.state === 'waiting') {
    g.biteClock -= dt;
    if (g.biteClock <= 0) {
      g.state = 'bite'; g.biteClock = 2.3; g.events.push('bite');
      burst(g, g.target.x, g.target.y, 'water', 23); say(g, 'STRIKE!', 2.3);
    }
  } else if (g.state === 'bite') {
    g.biteClock -= dt;
    if (g.biteClock <= 0) lose(g, 'The bait came back empty.');
  } else if (g.state === 'fight') {
    g.fightClock += dt; g.surgeClock -= dt;
    if (g.surgeClock <= 0) { g.surge *= -1; g.surgeClock = 2.3 + random(g) * 1.6; g.events.push('surge'); }
    g.lean = clamp(input.lean || 0, -1, 1);
    g.reeling = !!input.reel;
    const following = g.lean * g.surge > .3;
    const run = .5 + .5 * Math.sin(g.fightClock * 2.2);
    const force = .27 + run * .28 + (g.reeling ? .30 : -.10) + (following ? -.17 : .12) - g.rod * .025;
    g.tension = clamp(g.tension + (force - g.tension) * dt * 1.9, .02, 1.1);
    g.strain = g.tension > .83 ? g.strain + dt : Math.max(0, g.strain - dt * 2);
    g.slack = g.tension < .17 ? g.slack + dt : Math.max(0, g.slack - dt);
    const sweet = g.tension >= .32 && g.tension <= .75;
    if (g.reeling && sweet) {
      const rate = rods[g.rod].pull * (following ? .075 : .02) / (1 + g.weight * .025);
      g.energy = Math.max(0, g.energy - dt * rate);
      g.progress = Math.min(1, g.progress + dt * rate * 1.1);
    } else if (!following) g.progress = Math.max(0, g.progress - dt * .025);
    g.fishX += (g.target.x + g.surge * 62 - g.progress * 300 - g.fishX) * dt * .9;
    g.fishY = g.target.y + Math.sin(g.fightClock * 1.8) * 13;
    if (g.strain > 2.3) lose(g, 'The line broke. Ease the reel during a hard run.');
    else if (g.slack > 3.2) lose(g, 'The hook slipped. Keep some pressure on the fish.');
    else if (g.energy <= 0 || g.progress >= 1) land(g);
  }
}
export function buyRod(g, i) {
  if (!rods[i] || i <= g.rod) return false;
  if (g.coins < rods[i].price) { say(g, 'A few more catches will cover it.'); return false; }
  g.coins -= rods[i].price; g.rod = i; g.events.push('buy'); say(g, rods[i].name + ' equipped.'); return true;
}
export function chooseBait(g, i) {
  if (i < 0 || i >= baits.length) return;
  if (!g.baitOwned[i]) {
    if (g.coins < 12) { say(g, 'A bait tin costs 12 coins.'); return; }
    g.coins -= 12; g.baitOwned[i] = true; g.events.push('buy');
  }
  g.bait = i; say(g, baits[i] + ' on the hook.');
}
export function selectSpot(g, i) {
  if (!spots[i]) return;
  g.spot = i; g.state = 'idle'; g.atlas = false; g.shop = false; g.frozen = false;
  g.minute += 12; say(g, spots[i].name + ' · best at ' + spots[i].time.toLowerCase(), 4);
}
export function advance(g) {
  g.minute += 72; if (g.minute >= 720) { g.minute -= 720; g.day++; }
  g.phase = phaseAt(g.minute); say(g, 'An hour passes. Now ' + g.phase + '.', 3);
}
