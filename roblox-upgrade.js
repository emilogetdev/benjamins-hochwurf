(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const style = document.createElement('style');
  style.textContent = `
    :root{--roblox-blue:#00a2ff;--roblox-dark:#20232b;--roblox-panel:#f2f4f7;--roblox-border:#fff;--roblox-shadow:#68717d}
    body{background:linear-gradient(180deg,#73c9ff 0%,#bceaff 35%,#7ca4c4 36%,#536b82 100%);font-family:Arial,Helvetica,sans-serif}
    .app{max-width:1280px;padding:clamp(10px,2vw,24px)}
    header{background:linear-gradient(180deg,#303640,#20252d);border:4px solid #fff;padding:16px;border-radius:6px;box-shadow:0 6px 0 #111820,0 12px 24px #17263866}
    h1{color:#fff;text-shadow:0 3px 0 #111}
    .subtitle{color:#d5e5f4}
    .stat{border-radius:4px;background:linear-gradient(#fff,#e4e9ef);border:2px solid #fff;box-shadow:0 4px 0 #8b96a3}
    .gamePanel,.sidePanel{border-radius:5px;border:4px solid #fff;box-shadow:0 7px 0 #4b5a69,0 14px 28px #17263866}
    .gameTop{background:linear-gradient(#fff,#e8edf2)}
    .action,.buy,.upBuy,.tab,.secondary{border-radius:4px;font-weight:900;text-shadow:0 1px #0002}
    .action{background:linear-gradient(#22b8ff,#0878cf);box-shadow:0 5px 0 #07518a;border:2px solid #fff}
    .secondary{background:linear-gradient(#68798c,#3c4b5d);color:#fff;border:2px solid #fff;box-shadow:0 4px 0 #263746}
    .tab{border:2px solid #fff}
    .tab.active{background:linear-gradient(#22b8ff,#0878cf);box-shadow:0 4px 0 #07518a}
    .itemCard,.upCard,.challengeCard{border-radius:4px;border:2px solid #b6c8d8;box-shadow:0 4px 0 #a6b8c8}
    .intro{background:radial-gradient(ellipse at 50% 30%,#3b83b9 0%,#18334f 48%,#101722 100%);overflow:auto}
    .introBox{position:relative;width:min(900px,100%);padding:clamp(18px,4vw,34px);border:4px solid #fff;border-radius:7px;background:linear-gradient(160deg,#394552,#202833 62%,#151b24);box-shadow:0 9px 0 #0b1119,0 24px 70px #0009;overflow:hidden}
    .introBox:before{content:"";position:absolute;inset:0 0 auto;height:8px;background:linear-gradient(90deg,#00a2ff,#fff,#00a2ff)}
    .introBox h2{font-size:clamp(28px,6vw,48px);line-height:1.04;color:#fff;text-shadow:0 4px 0 #111;margin:12px 0}
    .introBox p{font-size:clamp(13px,2vw,17px);line-height:1.5;color:#d9e8f7}
    .intro canvas{max-height:380px;border:4px solid #fff;border-radius:5px;box-shadow:0 6px 0 #101820}
    .introButtons{margin-top:20px}
    #introStart{min-width:min(100%,290px);font-size:16px;padding:16px 22px}
    #skipIntro{display:none!important}
    .updateOverlay{backdrop-filter:blur(7px)}
    .updateBox{border-radius:5px;border:4px solid #fff;box-shadow:0 8px 0 #4b5a69,0 18px 45px #0008}
    .resetProgress{width:100%;margin-top:10px;padding:12px;background:linear-gradient(#ff7777,#c93434);color:#fff;border:2px solid #fff;border-radius:4px;font-weight:900;box-shadow:0 4px 0 #812020}
    .resetProgress:active{transform:translateY(3px);box-shadow:0 1px 0 #812020}
    @media(max-width:760px){header{padding:12px}.introBox{padding:16px}.intro canvas{max-height:250px}}
  `;
  document.head.appendChild(style);

  const skip = $('skipIntro');
  if (skip) skip.remove();

  const introTitle = document.querySelector('.introBox h2');
  const introText = document.querySelector('.introBox > p');
  const introTag = document.querySelector('.introBox .pill');
  const start = $('introStart');
  if (introTag) introTag.textContent = '🎬 OFFIZIELLES STORY-INTRO';
  if (introTitle) introTitle.textContent = 'BENJAMINS HOCHWURF-SIMULATOR';
  if (introText) introText.textContent = 'Ein neues Abenteuer beginnt. Schau dir die komplette Story an, bevor du die Arena betrittst.';
  if (start) start.textContent = '▶ STORY STARTEN';

  const updateBox = document.querySelector('.updateBox');
  if (updateBox && !$('resetProgress')) {
    const reset = document.createElement('button');
    reset.id = 'resetProgress';
    reset.className = 'resetProgress';
    reset.type = 'button';
    reset.textContent = '↻ SPIELSTAND ZURÜCKSETZEN · NEU ANFANGEN';
    reset.addEventListener('click', () => {
      const ok = window.confirm('Wirklich ganz von vorne anfangen? Münzen, Bestleistung, Items, Upgrades, Welten und Missionen werden gelöscht.');
      if (!ok) return;
      try {
        localStorage.removeItem('benjaminHighwurf_v2');
        localStorage.removeItem('benjaminChallenge_v1');
      } catch (e) {}
      window.location.reload();
    });
    updateBox.appendChild(reset);
  }
})();
