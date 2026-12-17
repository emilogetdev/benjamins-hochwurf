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
    .intro{overflow-y:auto;align-items:center;background:radial-gradient(ellipse at 18% 15%,#26b8ff 0,#174d75 34%,#081421 78%);padding:clamp(12px,3vw,30px)}
    .introBox{width:min(980px,100%);padding:0;overflow:hidden;border:3px solid #dff5ff;border-radius:14px;background:#111c28;box-shadow:0 10px 0 #07101a,0 30px 80px #000b}
    .introHero{position:relative;display:grid;grid-template-columns:190px 1fr;grid-template-areas:"eyebrow eyebrow" "character title" "character lead" "blocks blocks";align-items:center;gap:8px 18px;text-align:left;padding:clamp(24px,5vw,48px) clamp(18px,4vw,40px) 25px;background:linear-gradient(130deg,#142334 0%,#1d4563 55%,#087db4 100%);isolation:isolate}
    .introHero:after{content:"";position:absolute;inset:0;z-index:-1;opacity:.22;background-image:linear-gradient(30deg,transparent 48%,#b5eaff 49%,transparent 50%),linear-gradient(120deg,transparent 48%,#b5eaff 49%,transparent 50%);background-size:46px 46px}
    .heroEyebrow{grid-area:eyebrow;font-size:11px;letter-spacing:3px;font-weight:1000;color:#b8dff5;text-align:center}
    .heroEyebrow span{color:#ffd45a;margin:0 6px}
    .heroCharacter{grid-area:character;position:relative;width:150px;height:174px;margin:8px auto 0;filter:drop-shadow(0 10px 5px #06111b88)}
    .heroCharacter span{position:absolute;display:block}
    .hc-shadow{left:13px;bottom:2px;width:124px;height:14px;border-radius:50%;background:#071521aa}
    .hc-leg{top:105px;width:34px;height:51px;background:linear-gradient(90deg,#1d3550,#395a7c);border:3px solid #eaf8ff;border-radius:4px;box-shadow:0 5px 0 #0b1c2b}
    .hc-leg-left{left:38px}.hc-leg-right{right:38px}
    .hc-shoe{top:148px;width:43px;height:21px;background:linear-gradient(#46caff,#0787c5);border:3px solid #fff;border-radius:5px 8px 4px 4px;box-shadow:0 4px 0 #075079}
    .hc-shoe-left{left:29px}.hc-shoe-right{right:29px}
    .hc-body{left:35px;top:61px;width:80px;height:60px;background:linear-gradient(135deg,#ff9b37,#ed5d18);border:3px solid #fff;border-radius:8px;box-shadow:0 5px 0 #913c12}
    .hc-body i{position:absolute;left:34px;top:7px;width:5px;height:43px;background:#ffe4a8}
    .hc-body b{position:absolute;left:22px;bottom:7px;width:30px;height:12px;background:#c64c12;border-radius:3px}
    .hc-arm{top:68px;width:20px;height:52px;background:#ff8a2c;border:3px solid #fff;border-radius:6px;box-shadow:0 4px 0 #a74413}
    .hc-arm-left{left:18px;transform:rotate(12deg)}.hc-arm-right{right:18px;transform:rotate(-12deg)}
    .hc-head{left:48px;top:8px;width:55px;height:54px;background:#f0bf94;border:3px solid #fff;border-radius:8px;box-shadow:0 4px 0 #9c6847}
    .hc-eye{position:absolute;top:22px;width:5px;height:7px;background:#18232d;border-radius:2px}
    .hc-eye-left{left:13px}.hc-eye-right{right:13px}
    .hc-smile{position:absolute;left:19px;top:34px;width:14px;height:7px;border-bottom:3px solid #914b38;border-radius:0 0 12px 12px}
    .hc-hair{left:42px;top:1px;width:68px;height:25px;background:#30241e;clip-path:polygon(0 100%,0 35%,18% 0,37% 30%,60% 0,80% 30%,100% 10%,100% 100%,82% 72%,65% 100%,44% 72%,20% 100%);z-index:2}
    .heroTitle{grid-area:title;font-size:clamp(36px,7vw,72px);line-height:.91;letter-spacing:-2px;font-weight:1000;color:#fff;text-shadow:0 5px 0 #10202e,0 10px 20px #0007}
    .heroTitle span{color:#ffd45a}
    .heroLead{grid-area:lead;font-size:clamp(15px,2.5vw,21px);font-weight:800;color:#e5f5ff;margin:0}
    .heroBlocks{grid-area:blocks;display:flex;justify-content:center;align-items:end;gap:8px;height:38px;margin-top:8px}
    .heroBlocks i{display:block;width:clamp(22px,5vw,38px);height:22px;background:linear-gradient(135deg,#62c7ff,#0878cf);border:2px solid #fff;box-shadow:0 4px 0 #0a426b}
    .heroBlocks i:nth-child(2n){height:34px;background:linear-gradient(135deg,#ffe27b,#e5a900);box-shadow:0 4px 0 #8e6100}
    .heroBlocks i:nth-child(3n){height:17px;background:linear-gradient(135deg,#5de59a,#07964c);box-shadow:0 4px 0 #075c32}
    .heroInfo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:18px;background:#eef4f7}
    .heroInfo>div{background:#fff;border:2px solid #d5e0e8;border-radius:7px;padding:13px;box-shadow:0 4px 0 #c0ccd5}
    .heroInfo b{display:block;font-size:12px;color:#243746}
    .heroInfo small{display:block;color:#637687;line-height:1.4;margin-top:5px;font-size:11px}
    #introCanvas{display:block!important;width:100%;max-height:clamp(170px,34vw,320px);aspect-ratio:800/320;object-fit:contain;background:linear-gradient(#8bd3f4,#e8f6fc);border-top:3px solid #d5e5ee}
    .introButtons{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 18px;background:#eef4f7}
    .introButtons button{min-height:52px}
    #introStart{grid-column:1/-1;font-size:18px;padding:17px;background:linear-gradient(#22c5ff,#0878cf);box-shadow:0 5px 0 #07518a}
    .heroFootnote{text-align:center!important;color:#6b7d8d!important;font-size:11px!important;padding:0 12px 17px!important;margin:12px 0 0!important;background:#eef4f7}
    .updateOverlay{backdrop-filter:blur(8px);overflow-y:auto}
    .updateBox{width:min(600px,100%);padding:clamp(18px,3vw,28px);border:4px solid #fff;border-radius:8px;background:linear-gradient(#fff,#e8edf1);box-shadow:0 8px 0 #536575,0 22px 50px #0008}
    .updateBox h2{font-size:clamp(22px,4vw,30px);color:#1e2831}
    .updateBox ul{line-height:1.7;padding-left:22px}
    .updateBox .action{width:100%;margin-top:12px}
    .resetProgress{width:100%;padding:13px 15px;background:linear-gradient(#ff7777,#c93434);color:#fff;border:2px solid #fff;border-radius:6px;font-weight:900;box-shadow:0 4px 0 #812020}
    .deviceDetails{display:grid;gap:9px}.deviceRow{display:flex;justify-content:space-between;gap:12px;padding:11px;background:#fff;border:1px solid #c5cdd3;border-radius:6px}.deviceRow span{text-align:right;color:#647483;overflow-wrap:anywhere}
    .footer{color:#fff;text-shadow:0 1px 3px #223}
    .footer button{margin-top:10px}
    .toast{z-index:60}
    @media(max-width:850px){.layout{grid-template-columns:1fr}.sidePanel{max-height:none;overflow:visible}.tabs{position:relative}.app{padding:10px 10px 36px}}
    @media(max-width:560px){.app{padding:7px 7px 24px}.gamePanel,.sidePanel{border-width:2px}.gameTop{padding:9px}.sidePanel{padding:9px}.tab{font-size:11px;padding:9px 3px}.itemCard,.upCard{padding:9px}.stat{font-size:11px;padding:7px 3px}.intro{padding:8px}.introBox{border-width:2px;border-radius:8px}.introHero{grid-template-columns:104px 1fr;gap:7px;padding:17px 12px}.heroCharacter{transform:scale(.76);transform-origin:top center;margin:0 auto -28px}.heroTitle{font-size:clamp(29px,8vw,42px);letter-spacing:-1px}.heroLead{font-size:13px}.heroInfo{padding:10px;gap:7px}.heroInfo>div{padding:9px}.introButtons{padding:0 10px 8px}.introButtons button{min-height:44px;font-size:13px}.heroFootnote{padding-bottom:10px!important}header{padding:12px}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.stat{padding:8px 5px;font-size:12px}.controls{grid-template-columns:1fr}.actionButtons{display:grid;grid-template-columns:1fr}.actionButtons button{width:100%;min-width:0}.tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.heroInfo{grid-template-columns:1fr}.heroInfo>div{display:flex;gap:9px;align-items:center}.heroInfo small{margin-top:0}.introButtons{grid-template-columns:1fr}.introButtons #introStart{grid-column:auto}}
  `;
  document.head.appendChild(css);

  const skip = $('skipIntro');
  if (skip) skip.textContent = 'DIREKT ZUR ARENA';
  const start = $('introStart');
  const enter = () => {
    $('intro').style.display = 'none';
    $('updateOverlay').style.display = 'flex';
  };
  // Keep the cinematic intro click handler from game.js.
  if (skip) skip.onclick = enter;
  const close = $('closeUpdate');
  if (close) close.onclick = () => { $('updateOverlay').style.display = 'none'; };
})();