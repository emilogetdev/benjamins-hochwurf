(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('game');
  const ctx = canvas.getContext('2d');
  const introCanvas = $('introCanvas');
  const ictx = introCanvas.getContext('2d');

  const items = [
    { id: 'apple', name: 'Apfel', emoji: '🍎', price: 0, weight: 1 },
    { id: 'drink', name: 'Durstlöscher', emoji: '🧃', price: 80, weight: 1.12 },
    { id: 'bottle', name: 'Glasflasche', emoji: '🍾', price: 220, weight: 1.28 },
    { id: 'melon', name: 'Melone', emoji: '🍉', price: 500, weight: 1.55 },
    { id: 'tv', name: 'Fernseher', emoji: '📺', price: 1200, weight: 1.55 },
    { id: 'sofa', name: 'Sofa', emoji: '🛋️', price: 2800, weight: 1.7 },
    { id: 'car', name: 'Spielzeugauto', emoji: '🚗', price: 5500, weight: 1.65 },
    { id: 'basketball', name: 'Basketball', emoji: '🏀', price: 9000, weight: 1.0 },
    { id: 'backpack', name: 'Schulrucksack', emoji: '🎒', price: 14000, weight: 1.35 },
    { id: 'teddy', name: 'Riesen-Teddy', emoji: '🧸', price: 22000, weight: 1.4 },
    { id: 'guitar', name: 'Gitarre', emoji: '🎸', price: 38000, weight: 1.15 },
    { id: 'safe', name: 'Tresor', emoji: '🔐', price: 75000, weight: 1.65 },
    { id: 'boulder', name: 'Felsbrocken', emoji: '🪨', price: 125000, weight: 1.9 },
    { id: 'rocket', name: 'Spielzeug-Rakete', emoji: '🚀', price: 220000, weight: 0.72 },
    { id: 'golden', name: 'Goldener Benjamin', emoji: '👑', price: 450000, weight: 0.62 }
  ];

  const worlds = [
    { id:'school', name:'Schulhof', emoji:'🏫', price:0, sky1:'#83cbed', sky2:'#e9f8ff', ground:'#527b5d', detail:'#85b78c', desc:'Die klassische Arena.' },
    { id:'beach', name:'Strand', emoji:'🏖️', price:350, sky1:'#38bdf8', sky2:'#d9f6ff', ground:'#d8b878', detail:'#f4d99b', desc:'Sonne, Sand und Meer.' },
    { id:'forest', name:'Zauberwald', emoji:'🌲', price:1200, sky1:'#174b43', sky2:'#9bc8a1', ground:'#315c3c', detail:'#6e9b55', desc:'Eine geheimnisvolle Wald-Arena.' },
    { id:'moon', name:'Mond', emoji:'🌙', price:5000, sky1:'#111827', sky2:'#64748b', ground:'#626b7a', detail:'#aab4c4', desc:'Schwerelose Mond-Atmosphäre.' },
    { id:'candy', name:'Candy-Welt', emoji:'🍬', price:15000, sky1:'#f5a7d6', sky2:'#ffe4f2', ground:'#c77bc1', detail:'#f4b9e8', desc:'Alles ist bunt und süß.' },
    { id:'space', name:'Weltraum', emoji:'🚀', price:50000, sky1:'#090d2b', sky2:'#343c83', ground:'#29245e', detail:'#5554a5', desc:'Die ultimative Hochwurf-Arena.' }
  ];

  const upgradeDefs = [
    { id: 'power', name: 'Wurfkraft', emoji: '💪', desc: 'Mehr Startgeschwindigkeit beim Werfen', max: 8, baseCost: 40, costScale: 1.55, effect: lv => 1 + lv * 0.12 },
    { id: 'coins', name: 'Münzen-Magnet', emoji: '🧲', desc: 'Mehr Münzen pro Fang', max: 8, baseCost: 50, costScale: 1.6, effect: lv => 1 + lv * 0.18 },
    { id: 'charge', name: 'Schnell-Laden', emoji: '⚡', desc: 'Power-Leiste lädt schneller', max: 6, baseCost: 60, costScale: 1.65, effect: lv => 1 + lv * 0.2 },
    { id: 'crit', name: 'Glückstreffer', emoji: '🍀', desc: 'Chance auf Bonus-Höhe & Münzen', max: 5, baseCost: 90, costScale: 1.75, effect: lv => lv * 0.08 },
    { id: 'catch', name: 'Sicherer Fang', emoji: '🧤', desc: 'Größerer Fang-Bereich', max: 4, baseCost: 70, costScale: 1.7, effect: lv => 78 + lv * 10 },
    { id: 'height', name: 'Höhen-Booster', emoji: '🚀', desc: 'Jeder Wurf bekommt extra Schub', max: 10, baseCost: 180, costScale: 1.65, effect: lv => 1 + lv * 0.09 },
    { id: 'bonus', name: 'Münzregen', emoji: '💰', desc: 'Noch mehr Münzen nach jedem Fang', max: 10, baseCost: 220, costScale: 1.7, effect: lv => 1 + lv * 0.12 },
    { id: 'luck', name: 'Glücksbringer', emoji: '🌟', desc: 'Erhöht die Chance auf Glückstreffer', max: 8, baseCost: 260, costScale: 1.8, effect: lv => lv * 0.025 },
    { id: 'turbo', name: 'Turbo-Antrieb', emoji: '🔥', desc: 'Gibt jedem Wurf zusätzlichen Schub', max: 12, baseCost: 420, costScale: 1.72, effect: lv => 1 + lv * 0.075 },
    { id: 'magnet', name: 'Super-Magnet', emoji: '🧲', desc: 'Mehr Münzen bei besonders hohen Würfen', max: 10, baseCost: 550, costScale: 1.78, effect: lv => 1 + lv * 0.1 },
    { id: 'spring', name: 'Sprungfedern', emoji: '🌀', desc: 'Benjamin fängt Gegenstände zuverlässiger', max: 8, baseCost: 650, costScale: 1.7, effect: lv => lv * 5 },
    { id: 'overdrive', name: 'Overdrive', emoji: '⚙️', desc: 'Erhöht die gesamte Wurfleistung', max: 10, baseCost: 1200, costScale: 1.9, effect: lv => 1 + lv * 0.06 }
  ];

  let save = {
    coins: 0, best: 0, owned: ['apple'], selected: 'apple',
    upgrades: { power: 0, coins: 0, charge: 0, crit: 0, catch: 0, height: 0, bonus: 0, luck: 0, turbo: 0, magnet: 0, spring: 0, overdrive: 0 }, world: 'school', ownedWorlds: ['school']
  };

  function safeStorageGet(key) {
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
    } catch (e) {}
    return null;
  }
  function safeStorageSet(key, val) {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, val);
    } catch (e) {}
  }

  try {
    const s = JSON.parse(safeStorageGet('benjaminHighwurf_v2') || 'null');
    if (s) save = { ...save, ...s, upgrades: { ...save.upgrades, ...(s.upgrades || {}) }, ownedWorlds: Array.isArray(s.ownedWorlds) ? s.ownedWorlds : ['school'] };
  } catch (e) {}

  let state = 'ready', power = 0, charging = false, obj = null, throwAnim = 0, skipFlight = false;
  let particles = [], last = 0, cameraY = 0, critFlash = 0, audioCtx = null;
  const ground = 415;

  function sfx(kind) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime, osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      if (kind === 'buy') {
        osc.type = 'square'; osc.frequency.setValueAtTime(520, t); osc.frequency.exponentialRampToValueAtTime(980, t + 0.12);
        gain.gain.setValueAtTime(0.055, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18); osc.start(t); osc.stop(t + 0.19);
      } else if (kind === 'fall') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(280, t); osc.frequency.exponentialRampToValueAtTime(110, t + 0.32);
        gain.gain.setValueAtTime(0.025, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34); osc.start(t); osc.stop(t + 0.35);
      } else if (kind === 'catch') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(660, t); osc.frequency.exponentialRampToValueAtTime(1180, t + 0.16);
        gain.gain.setValueAtTime(0.07, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3); osc.start(t); osc.stop(t + 0.31);
      } else if (kind === 'crit') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(440, t); osc.frequency.exponentialRampToValueAtTime(1320, t + 0.25);
        gain.gain.setValueAtTime(0.08, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35); osc.start(t); osc.stop(t + 0.36);
      }
    } catch (e) {}
  }

  function upgradeCost(def, level) { return Math.floor(def.baseCost * Math.pow(def.costScale, level)); }
  function getUpgradeEffect(id) {
    const def = upgradeDefs.find(u => u.id === id);
    return def.effect(save.upgrades[id] || 0);
  }
  function persist() {
    safeStorageSet('benjaminHighwurf_v2', JSON.stringify(save));
    const badge = $('saveStatus'); if (badge) badge.textContent = '💾 Lokal gespeichert';
    updateStats(); renderShop(); renderUpgrades();
  }
  function updateStats() {
    $('coins').textContent = Math.floor(save.coins);
    $('best').textContent = save.best.toFixed(1) + ' m';
    $('height').textContent = (obj ? Math.max(0, obj.maxY / 12) : 0).toFixed(1) + ' m';
  }
  function toast(t) {
    const el = $('toast'); el.textContent = t; el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 1800);
  }

  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      $('shopPanel').style.display = tab === 'shop' ? 'block' : 'none';
      $('upgradesPanel').style.display = tab === 'upgrades' ? 'block' : 'none';
      $('worldsPanel').style.display = tab === 'worlds' ? 'block' : 'none';
      if (tab === 'worlds') renderWorlds();
    });
  });

  function renderShop() {
    $('shop').innerHTML = '';
    items.forEach(it => {
      const owned = save.owned.includes(it.id);
      const el = document.createElement('div');
      el.className = 'itemCard';
      el.innerHTML = `<div class="itemRow"><div><div class="itemName">${it.emoji} ${it.name}</div><div class="small">${it.id === 'apple' ? 'Start-Gegenstand' : 'Bessere Flugwerte · mehr Münzen pro Fang'}</div></div><button class="buy ${owned ? 'owned' : ''}">${owned ? (save.selected === it.id ? 'Ausgewählt' : 'Auswählen') : '🪙 ' + it.price}</button></div>`;
      el.querySelector('button').addEventListener('click', () => {
        if (owned) { save.selected = it.id; persist(); sfx('buy'); toast(it.name + ' ausgewählt!'); }
        else if (save.coins >= it.price) { save.coins -= it.price; save.owned.push(it.id); save.selected = it.id; persist(); sfx('buy'); toast(it.name + ' freigeschaltet!'); }
        else toast('Noch nicht genug Münzen!');
      });
      $('shop').appendChild(el);
    });
  }

  function renderUpgrades() {
    $('upgrades').innerHTML = '';
    upgradeDefs.forEach(def => {
      const lv = save.upgrades[def.id] || 0;
      const maxed = lv >= def.max;
      const cost = upgradeCost(def, lv);
      const el = document.createElement('div');
      el.className = 'upCard';
      el.innerHTML = `<div class="upRow"><div style="flex:1;min-width:0"><div class="upName">${def.emoji} ${def.name} <span style="color:#6a849c;font-weight:700">Lv ${lv}/${def.max}</span></div><div class="small">${def.desc}</div><div class="levelBar"><div class="levelFill" style="width:${(lv / def.max) * 100}%"></div></div></div><button class="upBuy ${maxed ? 'maxed' : ''}" ${maxed ? 'disabled' : ''}>${maxed ? 'MAX' : '🪙 ' + cost}</button></div>`;
      if (!maxed) {
        el.querySelector('button').addEventListener('click', () => {
          if (save.coins >= cost) { save.coins -= cost; save.upgrades[def.id] = lv + 1; persist(); sfx('buy'); toast(`${def.name} → Level ${lv + 1}!`); }
          else toast('Noch nicht genug Münzen!');
        });
      }
      $('upgrades').appendChild(el);
    });
  }

  function renderWorlds() {
    $('worlds').innerHTML = '';
    worlds.forEach(world => {
      const owned = save.ownedWorlds.includes(world.id);
      const selected = save.world === world.id;
      const el = document.createElement('div');
      el.className = 'itemCard';
      el.innerHTML = `<div class="itemRow"><div><div class="itemName">${world.emoji} ${world.name} ${selected ? '✓' : ''}</div><div class="small">${world.desc}</div></div><button class="buy ${selected ? 'owned' : ''}" ${!owned && save.coins < world.price ? 'disabled' : ''}>${selected ? 'Aktiv' : owned ? 'Auswählen' : '🪙 ' + world.price}</button></div>`;
      el.querySelector('button').addEventListener('click', () => {
        if (owned) { save.world = world.id; persist(); renderWorlds(); toast(world.name + ' ausgewählt!'); sfx('buy'); }
        else if (save.coins >= world.price) { save.coins -= world.price; save.ownedWorlds.push(world.id); save.world = world.id; persist(); renderWorlds(); toast(world.name + ' freigeschaltet!'); sfx('buy'); }
        else toast('Noch nicht genug Münzen!');
      });
      $('worlds').appendChild(el);
    });
  }

  function rounded(c, x, y, w, h, r, col) {
    c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
  }

  function drawBenjamin(c, x, y, scale = 1, pose = 0) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    const bounce = pose ? -4 : 0;

    // Ground shadow and chunky blue sneakers.
    c.fillStyle = '#172d40aa';
    c.beginPath(); c.ellipse(0, 0, 48, 10, 0, 0, Math.PI * 2); c.fill();
    rounded(c, -31, -23, 34, 19, 4, '#159bd7');
    rounded(c, 4, -23, 34, 19, 4, '#159bd7');
    c.fillStyle = '#dff7ff';
    c.fillRect(-28, -10, 29, 4); c.fillRect(7, -10, 29, 4);

    // Dark joggers with clear block-shaped legs.
    rounded(c, -27, -83 + bounce, 24, 64, 3, '#263d59');
    rounded(c, 4, -83 + bounce, 24, 64, 3, '#263d59');
    c.fillStyle = '#3c5a79';
    c.fillRect(-22, -75 + bounce, 5, 43); c.fillRect(10, -75 + bounce, 5, 43);

    // Orange hoodie torso and sleeves.
    rounded(c, -39, -157 + bounce, 78, 76, 7, '#f47b20');
    rounded(c, -45, -151 + bounce, 17, 58, 5, '#d95b16');
    rounded(c, 28, -151 + bounce, 17, 58, 5, '#ff9a36');
    c.fillStyle = '#ffd36b';
    c.fillRect(-3, -146 + bounce, 6, 59);
    rounded(c, -15, -137 + bounce, 30, 18, 4, '#d95b16');
    c.fillStyle = '#fff1d2';
    c.fillRect(-4, -133 + bounce, 8, 7);
    c.fillStyle = '#202a35';
    c.fillRect(-34, -84 + bounce, 68, 4);

    // New face, dark swept hair and bright cap band.
    rounded(c, -25, -213 + bounce, 50, 56, 8, '#efbd91');
    c.fillStyle = '#d99d72';
    c.fillRect(-30, -190 + bounce, 6, 15);
    c.fillRect(24, -190 + bounce, 6, 15);
    c.fillStyle = '#30241e';
    c.beginPath();
    c.moveTo(-29, -197 + bounce); c.lineTo(-27, -220 + bounce);
    c.lineTo(-10, -226 + bounce); c.lineTo(-2, -216 + bounce);
    c.lineTo(9, -227 + bounce); c.lineTo(21, -216 + bounce);
    c.lineTo(29, -220 + bounce); c.lineTo(29, -192 + bounce);
    c.lineTo(17, -200 + bounce); c.lineTo(5, -194 + bounce);
    c.lineTo(-9, -201 + bounce); c.lineTo(-20, -193 + bounce);
    c.closePath(); c.fill();
    c.fillStyle = '#18232d';
    c.fillRect(-13, -188 + bounce, 5, 7);
    c.fillRect(8, -188 + bounce, 5, 7);
    c.strokeStyle = '#8b4d38'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(0, -174 + bounce, 8, 0.18, Math.PI - 0.18); c.stroke();

    // Arms move up during the throw.
    c.save(); c.translate(-38, -146 + bounce); c.rotate(pose ? -0.85 : 0.12);
    rounded(c, -8, 0, 17, 43, 6, '#f47b20');
    rounded(c, -7, 37, 15, 13, 5, '#efbd91');
    c.restore();
    c.save(); c.translate(38, -146 + bounce); c.rotate(pose ? -0.95 : -0.12);
    rounded(c, -8, 0, 17, 43, 6, '#ff9a36');
    rounded(c, -7, 37, 15, 13, 5, '#efbd91');
    c.restore();
    c.restore();
  }
  function drawBackground(c, w, h, groundY) {
    c.clearRect(0, 0, w, h);
    const world = worlds.find(wr => wr.id === save.world) || worlds[0];
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, world.sky1); g.addColorStop(0.7, world.sky2); g.addColorStop(1, world.sky2);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffffa8';
    [[90, 75, 38], [130, 68, 48], [170, 78, 32], [590, 95, 34], [630, 83, 45], [672, 96, 28]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r * 0.55, 0, 7); c.fill(); });
    c.fillStyle = world.detail; c.fillRect(0, groundY - 35, w, 35);
    c.fillStyle = world.ground; c.fillRect(0, groundY - 10, w, 10);
    for (let i = 0; i < 10; i++) {
      const x = i * 94 - 10;
      c.fillStyle = world.detail; c.fillRect(x, groundY - 60, 55, 25);
      c.fillStyle = world.ground; c.fillRect(x + 8, groundY - 75, 40, 15);
    }
    c.fillStyle = '#e7e9ed'; c.fillRect(625, groundY - 155, 118, 120);
    c.fillStyle = '#b9c9d8'; c.fillRect(615, groundY - 165, 138, 16);
    c.fillStyle = '#d84f42'; c.fillRect(612, groundY - 184, 144, 23);
    c.fillStyle = '#8fd7ff'; c.fillRect(642, groundY - 135, 27, 30); c.fillRect(699, groundY - 135, 27, 30);
    c.fillStyle = '#8a6748'; c.fillRect(674, groundY - 83, 24, 48);
    c.fillStyle = world.ground; c.fillRect(0, groundY, w, h - groundY);
    for (let x = 10; x < w; x += 34) {
      for (let y = groundY + 12; y < h; y += 32) {
        c.fillStyle = '#88a96e'; c.fillRect(x, y, 17, 7);
        c.fillStyle = '#a5c887'; c.fillRect(x + 2, y, 13, 3);
      }
    }
    c.fillStyle = '#ffffff55'; c.fillRect(0, groundY, w, 2);
  }

  function drawItem(c, it, x, y, angle = 0, size = 30) {
    c.save(); c.translate(x, y); c.rotate(angle);
    c.font = `${size}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = '#23445a'; c.shadowBlur = 5; c.fillText(it.emoji, 0, 0); c.restore();
  }

  function drawGame() {
    const target = (obj && (state === 'flying' || state === 'falling')) ? Math.min(0, obj.y - 190) : 0;
    cameraY += (target - cameraY) * 0.12;
    ctx.fillStyle = '#83cbed'; ctx.fillRect(0, 0, 800, 480);
    ctx.save(); ctx.translate(0, -cameraY);
    drawBackground(ctx, 800, 480, ground);
    drawBenjamin(ctx, 400, ground, 1.08, throwAnim > 0);
    if (obj) {
      const it = items.find(i => i.id === obj.itemId) || items[0];
      drawItem(ctx, it, obj.x, obj.y, obj.angle, 40);
      if (obj.y > ground - 100 && obj.vy > 0) {
        ctx.strokeStyle = obj.isCrit ? '#ffd45a' : '#fff'; ctx.lineWidth = obj.isCrit ? 3 : 2;
        ctx.beginPath(); ctx.arc(obj.x, obj.y, 40, 0, Math.PI * 2); ctx.stroke();
      }
    }
    particles.forEach(p => {
      ctx.globalAlpha = Math.max(0, p.life / 35); ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 5, 5); ctx.globalAlpha = 1;
    });
    ctx.restore();
    if (critFlash > 0) { ctx.fillStyle = `rgba(255,212,90,${Math.min(0.25, critFlash / 20)})`; ctx.fillRect(0, 0, 800, 480); }
    ctx.textAlign = 'center'; ctx.font = 'bold 18px system-ui'; ctx.fillStyle = '#17334c';
    if (state === 'ready') ctx.fillText('HALTE DIE TASTE, UM KRAFT AUFZULADEN!', 400, 45);
    if (state === 'flying') ctx.fillText(obj && obj.isCrit ? '🍀 GLÜCKSTREFFER! NOCH HÖHER!' : 'ER FLIEGT NACH OBEN!', 400, 45);
    if (state === 'falling') ctx.fillText('ER KOMMT ZURÜCK — FANG IHN!', 400, 45);
    if (state === 'caught') { ctx.fillStyle = '#14764e'; ctx.font = 'bold 24px system-ui'; ctx.fillText('GEFANGEN! + MÜNZEN', 400, 48); }
  }

  let introStart = null, introPlaying = false;

  function drawIntro(t) {
    const c = ictx, sec = t / 1000;
    c.clearRect(0, 0, 800, 320);
    const sky = c.createLinearGradient(0, 0, 0, 320);
    sky.addColorStop(0, '#5eb0e0'); sky.addColorStop(0.55, '#a8daf5'); sky.addColorStop(1, '#e8f6fc');
    c.fillStyle = sky; c.fillRect(0, 0, 800, 320);
    c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(680, 55, 28, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff3c0aa'; c.beginPath(); c.arc(680, 55, 42, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffffcc';
    [[80, 50, 22], [115, 45, 28], [150, 52, 18], [520, 40, 24], [555, 36, 30]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); });
    c.fillStyle = '#d5a67b'; c.fillRect(0, 70, 345, 156);
    c.fillStyle = '#a85f48'; c.fillRect(0, 62, 345, 12);
    c.fillStyle = '#f4ddc0'; c.fillRect(0, 160, 345, 6);
    for (let x = 22; x < 325; x += 72) {
      for (let y = 88; y < 151; y += 46) {
        c.fillStyle = '#f6e9d4'; c.fillRect(x - 4, y - 4, 49, 34);
        c.fillStyle = '#74bbd3'; c.fillRect(x, y, 41, 26);
        c.fillStyle = '#eaf6f5'; c.fillRect(x + 19, y, 3, 26);
      }
    }
    c.fillStyle = '#486b7a'; c.fillRect(142, 167, 49, 59);
    c.fillStyle = '#c9e6ed'; c.fillRect(147, 172, 39, 27);
    c.fillStyle = '#f6f2da'; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('SCHULE', 166, 58);
    c.fillStyle = '#79ad6e'; c.fillRect(345, 151, 455, 76);
    c.fillStyle = '#d5e5b7'; c.fillRect(395, 198, 360, 2);
    c.fillStyle = '#b7d19e'; c.fillRect(0, 226, 800, 94);
    c.fillStyle = '#bd8b6e'; c.fillRect(0, 269, 800, 51);
    c.fillStyle = '#e9c3a5'; c.fillRect(0, 269, 800, 3);
    c.strokeStyle = '#84969a'; c.lineWidth = 1; c.beginPath();
    for (let x = 453; x < 800; x += 16) { c.moveTo(x, 130); c.lineTo(x, 251); }
    for (let y = 130; y <= 251; y += 13) { c.moveTo(453, y); c.lineTo(800, y); }
    c.stroke();
    c.fillStyle = '#607981';
    for (let x = 453; x < 800; x += 115) c.fillRect(x - 3, 124, 6, 132);
    c.fillRect(450, 125, 350, 5);
    c.fillStyle = '#52777d'; c.font = 'bold 13px system-ui'; c.textAlign = 'left'; c.fillText('SPORTPLATZ', 568, 117);
    for (const [x, col] of [[350, '#d97048'], [390, '#755d9c']]) {
      c.fillStyle = '#354354'; c.fillRect(x + 7, 236, 15, 6);
      c.fillStyle = col; c.beginPath(); c.roundRect(x, 240, 30, 29, 5); c.fill();
      c.fillStyle = '#ffffff55'; c.fillRect(x + 6, 249, 18, 3);
      c.strokeStyle = '#303e4a'; c.strokeRect(x + 9, 235, 12, 8);
    }
    const walking = sec < 3.8, bend = sec >= 5.2 && sec < 6.8, throwing = sec >= 7.0 && sec < 8.2;
    const flying = sec >= 7.4 && sec < 11.5, stuck = sec >= 11.2 && sec < 13.5, laughing = sec >= 13.2;
    let x = walking ? 40 + sec * 72 : 327;
    if (sec > 3.8) x = 327;
    c.save(); c.translate(x, 269);
    if (laughing) c.translate(0, Math.sin(sec * 14) * 2.5);
    const step = walking ? Math.sin(sec * 11) * 12 : 0;
    c.fillStyle = '#2d4965'; c.save(); c.translate(-5, -43); c.rotate(step / 60); c.fillRect(-10, 0, 12, 38); c.fillStyle = '#23323d'; c.fillRect(-12, 32, 22, 7); c.restore();
    c.fillStyle = '#3a5871'; c.save(); c.translate(5, -43); c.rotate(-step / 60); c.fillRect(-5, 0, 12, 38); c.fillStyle = '#23323d'; c.fillRect(-6, 32, 22, 7); c.restore();
    c.save(); c.translate(0, -44); c.rotate(bend ? 0.42 : 0);
    c.fillStyle = '#2586d1'; c.beginPath(); c.roundRect(-15, -47, 31, 49, 5); c.fill();
    c.fillStyle = '#f4d45d'; c.fillRect(-15, -34, 31, 7);
    c.fillStyle = '#e5b68d'; c.fillRect(-11, -72, 23, 27); c.fillRect(10, -61, 7, 7);
    c.fillStyle = '#70442c'; c.fillRect(-12, -76, 24, 8);
    c.fillStyle = '#8e9b69'; c.fillRect(-13, -82, 25, 9);
    c.fillStyle = '#30251f'; c.fillRect(6, -63, 3, 3);
    c.strokeStyle = '#784a3d'; c.lineWidth = 2; c.beginPath(); c.arc(8, -55, laughing ? 5 : 3, 0, Math.PI); c.stroke();
    c.save(); c.translate(8, -41);
    let armAngle = walking ? step / 35 : -0.15;
    if (bend) armAngle = -0.95; if (throwing) armAngle = -2.55; if (flying || stuck || laughing) armAngle = -0.4;
    c.rotate(armAngle); c.fillStyle = '#1971b7'; c.fillRect(-5, 0, 11, 31); c.fillStyle = '#e5b68d'; c.fillRect(-4, 27, 10, 8); c.restore();
    c.restore(); c.restore();
    if (bend && sec >= 5.6) drawItem(c, items[0], x + 22, 228, 0, 22);
    if (flying) {
      const q = Math.min(1, (sec - 7.4) / 3.5);
      const ax = 355 + 210 * q, ay = 215 - 520 * q + 480 * q * q;
      drawItem(c, items[0], ax, ay, q * 6, 26);
      c.globalAlpha = 0.35; drawItem(c, items[0], ax - 12, ay + 18, q * 4, 16); c.globalAlpha = 1;
    }
    if (stuck || laughing) {
      drawItem(c, items[0], 620, 148, 0.4, 24);
      c.strokeStyle = '#ffd45a'; c.lineWidth = 2; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(620, 160); c.lineTo(620, 200); c.stroke(); c.setLineDash([]);
    }
    let caption = 'Benjamin geht nach der Schule am Sportplatz vorbei …';
    if (sec >= 3.8) caption = 'Er entdeckt vergessene Mappen am Zaun.';
    if (sec >= 5.2) caption = 'In einer Mappe steckt ein Apfel …';
    if (sec >= 7.0) caption = '… und Benjamin wirft ihn einfach mal hoch!';
    if (sec >= 11.2) caption = 'Oh nein – der Apfel bleibt im Zaun hängen!';
    if (sec >= 13.2) caption = 'Benjamin muss lachen – und probiert es wieder …';
    c.fillStyle = '#10283cee'; c.beginPath(); c.roundRect(18, 12, 764, 40, 12); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 16px system-ui'; c.textAlign = 'center'; c.fillText(caption, 400, 38);
    if (laughing) {
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x + 28, 125, 86, 34, 12); c.fill();
      c.fillStyle = '#344b5d'; c.font = 'bold 16px system-ui'; c.fillText('Ha ha!', x + 71, 148);
    }
    const p = Math.min(1, sec / 16);
    c.fillStyle = '#ffffff33'; c.fillRect(200, 300, 400, 6);
    c.fillStyle = '#49baff'; c.fillRect(200, 300, 400 * p, 6);
  }

  function introLoop(now) {
    if ($('intro').style.display === 'none') return;
    const t = introStart === null ? 0 : now - introStart;
    drawIntro(t);
    if (introPlaying && t > 16000) { enterGame(); return; }
    requestAnimationFrame(introLoop);
  }
  requestAnimationFrame(introLoop);

  function throwObject() {
    if (state !== 'ready') return;
    const it = items.find(i => i.id === save.selected);
    const force = Math.max(0.18, power / 100);
    const powerMul = getUpgradeEffect('power') * getUpgradeEffect('turbo') * getUpgradeEffect('overdrive');
    const critChance = Math.min(0.85, getUpgradeEffect('crit') + getUpgradeEffect('luck'));
    const isCrit = Math.random() < critChance;
    // Der Kaufpreis bestimmt die Flughoehe direkt: teurere Items fliegen immer hoeher.
    const itemFlightBonus = 1 + Math.min(1.5, Math.log10(it.price + 1) * 0.32);
    const baseVy = -(5 + force * 13) * powerMul * getUpgradeEffect('height') * itemFlightBonus;
    obj = { x: 400, y: ground - 180, vx: (Math.random() - 0.5) * 1.5, vy: isCrit ? baseVy * 1.35 : baseVy, angle: 0, maxY: 0, isCrit, itemPrice: it.price, itemId: it.id };
    state = 'flying'; throwAnim = 0.35; power = 0; charging = false; skipFlight = false;
    $('catchBtn').hidden = true; $('skipFlightBtn').hidden = false; $('skipFlightBtn').textContent = '⏩ FLUG ÜBERSPRINGEN';
    $('powerFill').style.width = '0%'; $('powerText').textContent = '0%';
    $('status').textContent = isCrit ? '🍀 Glückstreffer!' : 'Gegenstand fliegt!';
    $('throwBtn').textContent = 'WIRD GEWORFEN';
    if (isCrit) { critFlash = 25; sfx('crit'); toast('Glückstreffer! Extra hoch!'); }
    updateStats();
  }

  function awardCatch() {
    if (!obj || state !== 'falling') return;
    const catchY = ground - getUpgradeEffect('catch') - getUpgradeEffect('spring');
    const catchWindow = Math.max(28, 74 - (save.upgrades.catch || 0) * 6 - (save.upgrades.spring || 0) * 2);
    if (obj.y < catchY - catchWindow) { toast('Warte, bis der Gegenstand im Fangbereich ist!'); return; }
    if (obj.y > catchY + catchWindow) { toast('Zu spät! Der Gegenstand ist vorbei.'); return; }
    obj.y = catchY; state = 'caught'; $('catchBtn').hidden = true;
    $('status').textContent = '🧤 Benjamin hat automatisch gefangen!';
    const coinMul = getUpgradeEffect('coins') * getUpgradeEffect('bonus') * getUpgradeEffect('magnet');
    let gained = Math.max(3, Math.floor(obj.maxY / 48) + 3);
    const itemValueBonus = 1 + Math.log10((obj.itemPrice || 0) + 1) * 1.15;
    gained = Math.floor(gained * coinMul * itemValueBonus);
    if (obj.isCrit) gained = Math.floor(gained * 1.5);
    save.coins += gained;
    save.best = Math.max(save.best, obj.maxY / 12);
    persist(); sfx('catch');
    for (let i = 0; i < 18; i++) {
      particles.push({ x: 400, y: ground - 125, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 5, life: 28,
        color: obj.isCrit ? ['#ffe36e', '#ff9f43', '#65e6a3'][i % 3] : ['#ffe36e', '#ffffff', '#65e6a3'][i % 3] });
    }
    toast('Autofang: Gefangen! +' + gained + ' 🪙');
    setTimeout(resetRound, 1100);
  }

  function resetRound() {
    obj = null; state = 'ready'; skipFlight = false; $('skipFlightBtn').hidden = true; $('catchBtn').hidden = true;
    $('status').textContent = 'Bereit zum Werfen';
    $('throwBtn').textContent = 'HALTEN = AUFLADEN';
    updateStats();
  }

  $('skipFlightBtn').addEventListener('click', () => {
    if (state !== 'flying' && state !== 'falling') return;
    skipFlight = true;
    $('skipFlightBtn').textContent = '⏩ WIRD ÜBERSPRUNGEN …';
    $('status').textContent = 'Flug wird beschleunigt …';
  });

  function startCharge() { if (state === 'ready') charging = true; }
  function releaseCharge() { if (charging && state === 'ready') { charging = false; throwObject(); } }

  const throwButton = $('throwBtn');
  throwButton.addEventListener('contextmenu', e => e.preventDefault());
  throwButton.addEventListener('selectstart', e => e.preventDefault());
  throwButton.addEventListener('pointerdown', e => {
    e.preventDefault();
    try { throwButton.setPointerCapture(e.pointerId); } catch (err) {}
    if (state === 'ready') startCharge();
  });
  throwButton.addEventListener('pointerup', e => { e.preventDefault(); releaseCharge(); });
  throwButton.addEventListener('pointercancel', releaseCharge);
  throwButton.addEventListener('lostpointercapture', releaseCharge);
  throwButton.addEventListener('click', e => {
    // Keyboard / assistive-technology activation; pointer input is handled above.
    if (e.detail === 0 && state === 'ready') { power = 100; throwObject(); }
  });
  $('game').addEventListener('contextmenu', e => e.preventDefault());
  $('game').addEventListener('pointerdown', e => { e.preventDefault(); if (state === 'ready') startCharge(); });
  $('game').addEventListener('pointerup', releaseCharge);
  window.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat && state === 'ready') startCharge();  } });
  window.addEventListener('keyup', e => { if (e.code === 'Space') { e.preventDefault(); releaseCharge(); } });

  function update(dt) {
    if (critFlash > 0) critFlash -= dt / 16;
    const chargeSpeed = 0.065 * getUpgradeEffect('charge');
    if (charging) {
      power = Math.min(100, power + dt * chargeSpeed);
      $('powerFill').style.width = power + '%';
      $('powerText').textContent = Math.floor(power) + '%';
    }
    if (throwAnim > 0) throwAnim = Math.max(0, throwAnim - dt / 1000);
    if (obj && (state === 'flying' || state === 'falling')) {
      // Beim Fallen wirkt staerkere Schwerkraft; die Aufstiegsphase bleibt unveraendert.
      const flightDt = dt * (skipFlight ? 3 : 1);
      obj.vy += (state === 'falling' ? 0.028 : 0.012) * flightDt;
      obj.y += obj.vy * (flightDt / 16.67);
      obj.x += obj.vx * (flightDt / 16.67);
      obj.angle += 0.09 * (flightDt / 16.67);
      const h = Math.max(0, (ground - 180 - obj.y) / 12);
      obj.maxY = Math.max(obj.maxY, h * 12);
      $('height').textContent = (obj.maxY / 12).toFixed(1) + ' m';
      if (obj.vy > 0 && state === 'flying') { state = 'falling'; $('status').textContent = '🧤 AUTOFANG AKTIV – BENJAMIN FÄNGT SELBST!'; sfx('fall'); }
      const catchY = ground - getUpgradeEffect('catch') - getUpgradeEffect('spring');
      // Autofang: Benjamin catches at the exact catch line, independent of input or frame speed.
      if (state === 'falling' && obj.y >= catchY) {
        obj.y = catchY;
        awardCatch();
      }
    }
    particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.life--; });
    particles = particles.filter(p => p.life > 0);
    updateStats();
  }

  function loop(now) {
    const dt = Math.min(40, now - last || 16);
    last = now; update(dt); drawGame();
    requestAnimationFrame(loop);
  }

  renderShop(); renderUpgrades(); renderWorlds(); updateStats();
  if (safeStorageGet('benjaminHighwurf_v2')) { const badge = $('saveStatus'); if (badge) badge.textContent = safeStorageGet('benjamin_reset_version') === '4' ? '✅ Einmal-Reset gespeichert · Fortschritt lokal gesichert' : '💾 Spielstand geladen'; }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') safeStorageSet('benjaminHighwurf_v2', JSON.stringify(save)); });
  window.addEventListener('beforeunload', () => safeStorageSet('benjaminHighwurf_v2', JSON.stringify(save)));
  requestAnimationFrame(loop);

  window.addEventListener('benjamin-challenge-reward', e => { const amount = Math.max(0, Number(e.detail && e.detail.coins) || 0); if (amount) { save.coins += amount; persist(); toast('Mission-Belohnung: +' + amount + ' Münzen!'); sfx('buy'); } });

  function enterGame() { if (window.benjaminIntroMusic) window.benjaminIntroMusic.stop(); $('intro').style.display = 'none'; introPlaying = false; $('updateOverlay').style.display = 'flex'; }
  $('skipIntro').onclick = () => enterGame();
  $('closeUpdate').onclick = () => { $('updateOverlay').style.display = 'none'; };
  $('introStart').onclick = () => {
    if (introPlaying) return;
    try { if (window.benjaminIntroMusic) window.benjaminIntroMusic.play(); } catch (e) {}
    introPlaying = true; introStart = performance.now();
    $('introStart').disabled = true; $('introStart').textContent = 'Läuft …';
  };
})();
