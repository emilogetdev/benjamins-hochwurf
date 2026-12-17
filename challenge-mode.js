(() => {
  const KEY = 'benjaminChallenge_v1';
  const $ = id => document.getElementById(id);
  const day = new Date().toISOString().slice(0,10);
  const defaults = { day, catches: 0, streak: 0, bestStreak: 0, maxHeight: 0, xp: 0, claimed: [] };
  let data;
  try { data = { ...defaults, ...(JSON.parse(localStorage.getItem(KEY) || 'null') || {}) }; } catch { data = { ...defaults }; }
  if (data.day !== day) data = { ...defaults, xp: data.xp || 0 };
  const goals = [
    { id:'catch5', title:'Fang-Serie', desc:'Fange 5 Gegenstände.', target:5, get:()=>data.catches, reward:120 },
    { id:'height', title:'Höhenjäger', desc:'Erreiche bei einem Wurf mindestens 35 Meter.', target:35, get:()=>data.maxHeight, reward:180, suffix:' m' },
    { id:'streak3', title:'Combo-Meister', desc:'Schaffe 3 erfolgreiche Fänge hintereinander.', target:3, get:()=>data.bestStreak, reward:250 }
  ];
  const rank = () => Math.floor(data.xp / 500) + 1;
  const rankNames = ['Anfänger','Werfer','Profi','Champion','Legende','Weltraum-Legende'];
  const rankName = () => rankNames[Math.min(rank()-1, rankNames.length-1)] || 'Mythisch';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} };
  const style = document.createElement('style');
  style.textContent = `
    .tabs{grid-template-columns:repeat(4,minmax(0,1fr))}
    .challengeCard{background:linear-gradient(#fff,#e7f2fa);border:2px solid #c5d9e8;padding:11px;margin:0 0 9px;box-shadow:0 3px 0 #b1c8da}
    .challengeTop{display:flex;justify-content:space-between;gap:8px;font-weight:900}
    .challengeDesc{font-size:11px;color:#607b92;margin:5px 0}
    .challengeTrack{height:9px;background:#d0e0ec;margin-top:8px;overflow:hidden}
    .challengeFill{height:100%;background:linear-gradient(90deg,#49baff,#ffd45a)}
    .challengeReward{font-size:11px;color:#8a5a00;font-weight:900;margin-top:6px}
    .challengeRank{padding:12px;background:#203d59;color:#fff;margin-bottom:10px;border:3px solid #fff;box-shadow:0 4px 0 #9ab4c8}
    .challengeRank strong{font-size:20px}
    .challengeHint{font-size:11px;color:#607b92;line-height:1.5;margin:8px 0}
  `;
  document.head.appendChild(style);
  const tab = document.createElement('button');
  tab.className = 'tab'; tab.dataset.tab = 'challenges'; tab.textContent = '🎯 Missionen';
  document.querySelector('.tabs').appendChild(tab);
  const panel = document.createElement('div');
  panel.id = 'challengesPanel'; panel.style.display = 'none';
  panel.innerHTML = '<h2>🎯 Herausforderungen</h2><div id="challengeRank"></div><div id="challengeList"></div><p class="challengeHint">Die Aufgaben werden täglich erneuert. Jeder Rang macht die Ziele anspruchsvoller. Deine normalen Spielstände bleiben erhalten.</p>';
  document.querySelector('.sidePanel').appendChild(panel);
  const panels = { shop:$('shopPanel'), upgrades:$('upgradesPanel'), worlds:$('worldsPanel'), challenges:panel };
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      Object.entries(panels).forEach(([key, el]) => { el.style.display = key === btn.dataset.tab ? 'block' : 'none'; });
      if (btn.dataset.tab === 'challenges') render();
    });
  });
  function render() {
    const r = rank();
    $('challengeRank').innerHTML = '<div class="challengeRank"><div>🏅 RANG ' + r + ' · ' + rankName() + '</div><strong>' + data.xp + ' XP</strong><div class="challengeDesc" style="color:#d5e5f5">Noch ' + (500 - data.xp % 500) + ' XP bis zum nächsten Rang</div></div>';
    $('challengeList').innerHTML = '';
    goals.forEach(g => {
      const target = g.id === 'height' ? g.target + (r-1)*8 : g.target + (r-1)*2;
      const value = Math.min(target, g.get());
      const done = g.get() >= target;
      const claimed = data.claimed.includes(g.id);
      const card = document.createElement('div');
      card.className = 'challengeCard';
      card.innerHTML = '<div class="challengeTop"><span>' + g.title + '</span><span>' + (claimed ? '✅' : done ? '🏆' : '🎯') + '</span></div><div class="challengeDesc">' + g.desc.replace(/[0-9]+/, String(target)) + '</div><div class="challengeTop"><span>' + value + ' / ' + target + (g.suffix || '') + '</span><span>' + (claimed ? 'Abgeschlossen' : done ? 'Belohnung bereit' : 'In Arbeit') + '</span></div><div class="challengeTrack"><div class="challengeFill" style="width:' + Math.min(100, value/target*100) + '%"></div></div><div class="challengeReward">Belohnung: ' + g.reward + ' Münzen · ' + Math.floor(g.reward/2) + ' XP</div>';
      if (done && !claimed) {
        const button = document.createElement('button'); button.className = 'buy'; button.textContent = 'BELohnung ABHOLEN';
        button.addEventListener('click', () => {
          if (data.claimed.includes(g.id)) return;
          const coins = $('coins');
          const current = Number((coins.textContent || '0').replace(/[^0-9]/g,'')) || 0;
          // The core game owns its save object; rewards are granted through its visible coin counter.
          const reward = g.reward;
          const status = $('status');
          data.claimed.push(g.id); data.xp += Math.floor(reward/2);
          // Keep the reward persistent by storing a pending credit for the core save hook to apply.
          const pending = Number(localStorage.getItem('benjaminChallenge_pendingCoins') || 0) + reward;
          localStorage.setItem('benjaminChallenge_pendingCoins', String(pending));
          button.disabled = true; button.textContent = 'ABGEHOLT ✓';
          save(); render();
          if (status) status.textContent = 'Mission geschafft! +' + reward + ' Münzen';
          window.dispatchEvent(new CustomEvent('benjamin-challenge-reward', { detail:{ coins:reward } }));
        });
        card.appendChild(button);
      }
      $('challengeList').appendChild(card);
    });
  }
  function handleCatch() {
    const height = parseFloat(($('height').textContent || '0').replace(',', '.')) || 0;
    data.catches++;
    data.maxHeight = Math.max(data.maxHeight, height);
    const target = 20 + (rank()-1)*5;
    if (height >= target) { data.streak++; data.bestStreak = Math.max(data.bestStreak, data.streak); }
    else data.streak = 0;
    save(); render();
  }
  const toast = $('toast');
  if (toast) new MutationObserver(() => {
    if (/Gefangen!/.test(toast.textContent) && !toast.dataset.challengeHandled) {
      toast.dataset.challengeHandled = '1';
      handleCatch();
    }
    if (!/Gefangen!/.test(toast.textContent)) toast.dataset.challengeHandled = '';
  }).observe(toast, { childList:true, characterData:true, subtree:true });
  // Apply challenge rewards safely to the main game's existing coin save.
  window.addEventListener('benjamin-challenge-reward', e => {
    const mainKey = 'benjaminHighwurf_v2';
    try {
      const s = JSON.parse(localStorage.getItem(mainKey) || 'null');
      if (s) { s.coins = (Number(s.coins) || 0) + e.detail.coins; localStorage.setItem(mainKey, JSON.stringify(s)); }
    } catch {}
    const coins = $('coins');
    if (coins) coins.textContent = String((Number(coins.textContent.replace(/[^0-9]/g,'')) || 0) + e.detail.coins);
  });
  // Credit any rewards earned before a reload exactly once.
  const pending = Number(localStorage.getItem('benjaminChallenge_pendingCoins') || 0);
  if (pending > 0) {
    try {
      const s = JSON.parse(localStorage.getItem('benjaminHighwurf_v2') || 'null');
      if (s) { s.coins = (Number(s.coins) || 0) + pending; localStorage.setItem('benjaminHighwurf_v2', JSON.stringify(s)); }
      localStorage.removeItem('benjaminChallenge_pendingCoins');
    } catch {}
  }
  render();
})();