(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const css = document.createElement('style');
  css.textContent = `
    :root{--rbx-blue:#00a2ff;--rbx-blue-dark:#0878cf;--rbx-green:#08b86a;--rbx-ink:#20252b;--rbx-muted:#647483}
    html{min-height:100%;scroll-behavior:smooth}
    body{min-height:100vh;overflow-x:hidden;background:linear-gradient(180deg,#9bdcff 0,#e6f7ff 35%,#9fb5c7 35.2%,#71899d 100%);font-family:Arial,Helvetica,sans-serif;color:#20252b}
    .app{width:min(1480px,100%);max-width:1480px;margin:auto;padding:16px clamp(10px,2.4vw,32px) 34px}
    header{background:linear-gradient(180deg,#303943,#1e252d);border:3px solid #fff;border-radius:8px;padding:17px 20px;box-shadow:0 6px 0 #111820,0 13px 25px #17263855}
    h1{font-weight:1000;letter-spacing:-.7px;color:#fff;text-shadow:0 3px 0 #111;margin:0}
    .subtitle{color:#d5e5f0}
    .stats{gap:10px}
    .stat{border:2px solid #fff;border-radius:6px;background:linear-gradient(#fff,#e5e9ed);box-shadow:0 4px 0 #89939d;padding:10px 15px;color:#26333e}
    .stat span{color:#0878cf}
    .layout{grid-template-columns:minmax(0,1fr) minmax(290px,350px);align-items:start;gap:18px}
    .gamePanel,.sidePanel{border:3px solid #fff;border-radius:8px;background:#f4f6f8;color:#20242a;box-shadow:0 6px 0 #586b7a,0 13px 26px #152c4050;overflow:hidden}
    .gameTop{background:linear-gradient(#fff,#e9edf0);border-bottom:1px solid #c6cdd3}
    .pill{background:#e5f4ff;color:#075b91;border:1px solid #9bcce8;border-radius:5px;font-weight:900}
    canvas#game{display:block;width:100%;height:auto;aspect-ratio:800/480;touch-action:manipulation}
    .controls{background:#e1e6ea;border-top:1px solid #c5cdd4;grid-template-columns:minmax(0,1fr) auto}
    .action{background:linear-gradient(#22b8ff,#0878cf);border:2px solid #fff;border-radius:6px;box-shadow:0 4px 0 #07518a;color:#fff;font-weight:900}
    .action:active,.buy:active,.upBuy:active,.tab:active{transform:translateY(2px)}
    .secondary{background:linear-gradient(#748391,#465460);border:2px solid #fff;border-radius:6px;color:#fff;box-shadow:0 4px 0 #29343e}
    #catchBtn{background:linear-gradient(#20d878,#07964c);box-shadow:0 4px 0 #086535;min-width:145px;animation:catchPulse .8s infinite alternate}
    @keyframes catchPulse{from{filter:brightness(1)}to{filter:brightness(1.2);transform:scale(1.02)}}
    .sidePanel{padding:14px;max-height:none;height:auto;overflow:visible}
    .sidePanel h2{font-size:18px;font-weight:900;color:#20242a}
    .tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;position:relative;top:auto;background:transparent;padding:0 0 12px}
    .tab{min-width:0;padding:11px 5px;background:#d9e0e5;color:#26323c;border:2px solid #fff;border-radius:6px;font-weight:900;white-space:normal;box-shadow:0 3px 0 #9aa8b3}
    .tab.active{background:linear-gradient(#22b8ff,#0878cf);color:#fff;box-shadow:0 4px 0 #07518a}
    .itemCard,.upCard,.challengeCard{background:linear-gradient(#fff,#e9edf0);border:1px solid #c5cdd3;border-radius:6px;padding:12px;box-shadow:0 3px 0 #b5c0c8}
    .buy,.upBuy{background:linear-gradient(#22b8ff,#0878cf);color:#fff;border:2px solid #fff;border-radius:5px;box-shadow:0 3px 0 #07518a;font-weight:900}
    .buy.owned,.upBuy.maxed{background:linear-gradient(#25cf78,#07964c);box-shadow:0 3px 0 #086535}
    .intro{overflow-y:auto;align-items:center;background:radial-gradient(ellipse at 50% 12%,#b9eaff 0,#438bb8 38%,#14283d 100%);padding:clamp(12px,3vw,30px)}
    .introBox{width:min(900px,100%);padding:0;overflow:hidden;border:4px solid #fff;border-radius:12px;background:#202a35;box-shadow:0 9px 0 #0b1118,0 28px 70px #0009}
    .introHero{position:relative;overflow:hidden;text-align:center;padding:clamp(25px,6vw,58px) 18px 30px;background:linear-gradient(145deg,#202a35 0%,#31475a 55%,#176a9b 100%)}
    .heroEyebrow{font-size:11px;letter-spacing:3px;font-weight:1000;color:#b8dff5}
    .heroEyebrow span{color:#ffd45a;margin:0 6px}
    .heroLogo{font-size:clamp(48px,9vw,82px);filter:drop-shadow(0 7px 0 #1118);margin:12px 0 2px}
    .heroTitle{font-size:clamp(36px,8vw,72px);line-height:.9;letter-spacing:-2px;font-weight:1000;color:#fff;text-shadow:0 5px 0 #10202e,0 10px 20px #0007}
    .heroTitle span{color:#ffd45a}
    .heroLead{font-size:clamp(15px,2.5vw,21px);font-weight:800;color:#e5f5ff;margin:17px 0 4px}
    .heroBlocks{display:flex;justify-content:center;align-items:end;gap:8px;height:50px;margin-top:20px}
    .heroBlocks i{display:block;width:clamp(22px,5vw,38px);height:30px;background:linear-gradient(135deg,#62c7ff,#0878cf);border:3px solid #fff;box-shadow:0 5px 0 #0a426b}
    .heroBlocks i:nth-child(2n){height:44px;background:linear-gradient(135deg,#ffe27b,#e5a900);box-shadow:0 5px 0 #8e6100}
    .heroBlocks i:nth-child(3n){height:23px;background:linear-gradient(135deg,#5de59a,#07964c);box-shadow:0 5px 0 #075c32}
    .heroInfo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;padding:16px;background:#f0f4f7}
    .heroInfo>div{background:#fff;border:2px solid #d5e0e8;border-radius:7px;padding:12px;box-shadow:0 3px 0 #c0ccd5}
    .heroInfo b{display:block;font-size:12px;color:#243746}
    .heroInfo small{display:block;color:#637687;line-height:1.4;margin-top:5px;font-size:11px}
    #introCanvas{display:none!important}
    .introButtons{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 18px;background:#f0f4f7}
    .introButtons button{min-height:50px}
    #introStart{grid-column:1/-1;font-size:17px;padding:16px}
    .introButtons .resetProgress{grid-column:1/-1;margin:0}
    .heroFootnote{text-align:center!important;color:#6b7d8d!important;font-size:11px!important;padding:0 12px 16px!important;margin:12px 0 0!important;background:#f0f4f7}
    .updateOverlay{backdrop-filter:blur(8px);overflow-y:auto}
    .updateBox{width:min(600px,100%);padding:clamp(18px,3vw,28px);border:4px solid #fff;border-radius:8px;background:linear-gradient(#fff,#e8edf1);box-shadow:0 8px 0 #536575,0 22px 50px #0008}
    .updateBox h2{font-size:clamp(22px,4vw,30px);color:#1e2831}
    .updateBox ul{line-height:1.7;padding-left:22px}
    .updateBox .action{width:100%;margin-top:12px}
    .resetProgress{width:100%;padding:13px 15px;background:linear-gradient(#ff7777,#c93434);color:#fff;border:2px solid #fff;border-radius:6px;font-weight:900;box-shadow:0 4px 0 #812020}
    .footer{color:#fff;text-shadow:0 1px 3px #223}
    .footer button{margin-top:10px}
    .toast{z-index:60}
    @media(max-width:850px){.layout{grid-template-columns:1fr}.sidePanel{max-height:none;overflow:visible}.tabs{position:relative}.app{padding:10px 10px 36px}}
    @media(max-width:560px){header{padding:12px}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.stat{padding:8px 5px;font-size:12px}.controls{grid-template-columns:1fr}.actionButtons{display:grid;grid-template-columns:1fr}.actionButtons button{width:100%;min-width:0}.tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.heroInfo{grid-template-columns:1fr}.heroInfo>div{display:flex;gap:9px;align-items:center}.heroInfo small{margin-top:0}.introButtons{grid-template-columns:1fr}.introButtons #introStart,.introButtons .resetProgress{grid-column:auto}}
  `;
  document.head.appendChild(css);

  const reset = () => {
    const marker = 'benjamin_reset_version';
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key !== marker && (/^benjamin/i.test(key) || /challenge/i.test(key))) keys.push(key);
      }
      keys.forEach(key => localStorage.removeItem(key));
      localStorage.setItem(marker, '3');
      if (localStorage.getItem('benjaminHighwurf_v2') !== null || localStorage.getItem('benjaminChallenge_v1') !== null) throw new Error('Storage reset failed');
      location.reload();
    } catch (error) {
      alert('Der Browser blockiert den Spielspeicher. Öffne die Seite in Chrome und erlaube Website-Daten.');
    }
  };
  const resetNow = $('resetProgressNow');
  const resetFooter = $('resetProgressFooter');
  [resetNow, resetFooter].filter(Boolean).forEach(button => button.addEventListener('click', () => {
    if (confirm('Spielstand wirklich komplett zurücksetzen? Münzen, Upgrades, Welten und Missionen werden gelöscht.')) reset();
  }));

  const skip = $('skipIntro');
  if (skip) skip.textContent = 'DIREKT ZUR ARENA';
  const start = $('introStart');
  const enter = () => {
    $('intro').style.display = 'none';
    $('updateOverlay').style.display = 'flex';
  };
  if (start) start.onclick = enter;
  if (skip) skip.onclick = enter;
  const close = $('closeUpdate');
  if (close) close.onclick = () => { $('updateOverlay').style.display = 'none'; };
})();