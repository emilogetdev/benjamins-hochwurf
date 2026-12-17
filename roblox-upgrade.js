(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const css = document.createElement('style');
  css.textContent = `
    :root{--rbx-blue:#00a2ff;--rbx-green:#02b757;--rbx-yellow:#f5c400;--rbx-ink:#191b1f;--rbx-gray:#f2f4f5;--rbx-line:#c7cdd2}
    html{min-height:100%;scroll-behavior:smooth}
    body{margin:0;min-height:100vh;overflow-x:hidden;overflow-y:auto;background:linear-gradient(180deg,#8bd5ff 0,#ccefff 32%,#91b5cc 33%,#71899d 100%);font-family:Arial,Helvetica,sans-serif}
    .app{width:min(1440px,100%);max-width:1440px;margin:0 auto;padding:18px clamp(10px,2.4vw,32px) 48px}
    header{background:linear-gradient(180deg,#30343b,#202329);border:3px solid #fff;border-radius:8px;padding:18px;box-shadow:0 5px 0 #111820,0 12px 24px #17263855}
    h1{font-weight:900;letter-spacing:-.7px;color:#fff;text-shadow:0 3px 0 #111}
    .subtitle{color:#d9e6ef}
    .stats{gap:10px}
    .stat{border:2px solid #fff;border-radius:6px;background:linear-gradient(#fff,#e5e9ed);box-shadow:0 4px 0 #89939d;padding:10px 15px}
    .layout{grid-template-columns:minmax(0,1fr) minmax(290px,340px);align-items:start;gap:18px}
    .gamePanel,.sidePanel{border:3px solid #fff;border-radius:8px;background:#f2f4f5;color:#20242a;box-shadow:0 6px 0 #586b7a,0 13px 26px #152c4050;overflow:hidden}
    .gameTop{background:linear-gradient(#fff,#e9edf0);border-bottom:1px solid #c6cdd3}
    .pill{background:#e5f4ff;color:#075b91;border:1px solid #9bcce8;border-radius:5px;font-weight:900}
    canvas{display:block;width:100%;height:auto;aspect-ratio:800/480;touch-action:manipulation}
    .controls{background:#e1e6ea;border-top:1px solid #c5cdd4;grid-template-columns:minmax(0,1fr) auto}
    .action{background:linear-gradient(#22b8ff,#0878cf);border:2px solid #fff;border-radius:6px;box-shadow:0 4px 0 #07518a;color:#fff;font-weight:900}
    .action:active,.buy:active,.upBuy:active,.tab:active{transform:translateY(2px)}
    .secondary{background:linear-gradient(#6f7d8b,#43505c);border:2px solid #fff;border-radius:6px;color:#fff;box-shadow:0 4px 0 #29343e}
    #catchBtn{background:linear-gradient(#20d878,#07964c);box-shadow:0 4px 0 #086535;min-width:145px;animation:catchPulse .8s infinite alternate}
    @keyframes catchPulse{from{filter:brightness(1)}to{filter:brightness(1.22);transform:scale(1.025)}}
    .sidePanel{padding:14px;max-height:none;height:auto;overflow:visible}
    .sidePanel h2{font-size:18px;font-weight:900;color:#20242a}
    .tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;position:relative;top:auto;background:transparent;padding:0 0 12px}
    .tab{min-width:0;padding:11px 5px;background:#d9e0e5;color:#26323c;border:2px solid #fff;border-radius:6px;font-weight:900;white-space:normal;box-shadow:0 3px 0 #9aa8b3}
    .tab.active{background:linear-gradient(#22b8ff,#0878cf);color:#fff;box-shadow:0 4px 0 #07518a}
    .itemCard,.upCard,.challengeCard{background:linear-gradient(#fff,#e9edf0);border:1px solid #c5cdd3;border-radius:6px;padding:12px;box-shadow:0 3px 0 #b5c0c8}
    .buy,.upBuy{background:linear-gradient(#22b8ff,#0878cf);color:#fff;border:2px solid #fff;border-radius:5px;box-shadow:0 3px 0 #07518a;font-weight:900}
    .buy.owned,.upBuy.maxed{background:linear-gradient(#25cf78,#07964c);box-shadow:0 3px 0 #086535}
    .intro{overflow-y:auto;align-items:center;background:radial-gradient(ellipse at 50% 20%,#b5e8ff 0,#397eae 32%,#172b42 80%);padding:clamp(10px,3vw,30px)}
    .introBox{width:min(1000px,100%);padding:clamp(16px,3vw,34px);border:4px solid #fff;border-radius:8px;background:linear-gradient(155deg,#303c49,#151c25);box-shadow:0 8px 0 #0b1118,0 25px 65px #0009;position:relative}
    .introBox:before{content:"";position:absolute;inset:0 0 auto;height:9px;background:linear-gradient(90deg,#00a2ff,#fff,#00a2ff)}
    .introBox h2{font-size:clamp(26px,5vw,50px);line-height:1.04;color:#fff;text-shadow:0 4px 0 #0b1118;margin:14px 0 8px}
    .introBox p{color:#d8e8f4;font-size:clamp(13px,1.8vw,17px);line-height:1.5}
    .intro canvas{max-height:430px;aspect-ratio:800/320;border:4px solid #fff;border-radius:6px;box-shadow:0 6px 0 #0b1118;background:#7cc6e9}
    .introButtons{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:18px}
    #introStart{min-width:220px;padding:15px 24px;font-size:16px}
    #skipIntro{display:inline-flex!important;padding:14px 22px}
    .updateOverlay{backdrop-filter:blur(8px);overflow-y:auto}
    .updateBox{width:min(600px,100%);padding:clamp(18px,3vw,28px);border:4px solid #fff;border-radius:8px;background:linear-gradient(#fff,#e8edf1);box-shadow:0 8px 0 #536575,0 22px 50px #0008}
    .updateBox h2{font-size:clamp(22px,4vw,30px);color:#1e2831}
    .updateBox ul{line-height:1.7;padding-left:22px}
    .updateBox .action{width:100%;margin-top:12px}
    .resetProgress{width:100%;margin-top:12px;padding:15px;background:linear-gradient(#ff7777,#c93434);color:#fff;border:2px solid #fff;border-radius:6px;font-weight:900;box-shadow:0 4px 0 #812020}
    .footer{color:#fff;text-shadow:0 1px 3px #223}
    .toast{z-index:60}
    @media(max-width:850px){.layout{grid-template-columns:1fr}.sidePanel{max-height:none;overflow:visible}.tabs{position:relative}.app{padding:10px 10px 36px}}
    @media(max-width:520px){header{padding:12px}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.stat{padding:8px 5px;font-size:12px}.controls{grid-template-columns:1fr}.actionButtons{display:grid;grid-template-columns:1fr}.actionButtons button{width:100%;min-width:0}.tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.intro canvas{max-height:240px}.introButtons{display:grid;grid-template-columns:1fr}.introButtons button{width:100%}}
  `;
  document.head.appendChild(css);

  const skip = $('skipIntro');
  if (skip) {
    skip.hidden = false;
    skip.style.display = 'inline-flex';
    skip.textContent = '⏭ INTRO ÜBERSPRINGEN';
  }
  const tag=document.querySelector('.introBox .pill');
  const title=document.querySelector('.introBox h2');
  const introText=document.querySelector('.introBox > p');
  if(tag)tag.textContent='🎬 BENJAMIN · STORY-MODUS';
  if(title)title.textContent='DER ERSTE GROSSE WURF';
  if(introText)introText.textContent='Ein gewöhnlicher Nachmittag. Ein seltsamer Fund. Und eine Idee, die den ganzen Schulhof verändern wird.';
  const oldIntroNote=document.querySelector('.introBox p[style]');
  if(oldIntroNote)oldIntroNote.textContent='Du kannst die Story ansehen oder direkt in die Arena springen.';

  const overlay=$('updateOverlay');
  const box=document.querySelector('.updateBox');
  const close=$('closeUpdate');

  // The reset action is always available, even if an earlier attempt set the flag.
  if(box && close){
    close.textContent='▶ SPIEL STARTEN';
    close.onclick=()=>{overlay.style.display='none'};

    let resetButton=$('resetProgressNow');
    if(!resetButton){
      resetButton=document.createElement('button');
      resetButton.id='resetProgressNow';
      resetButton.type='button';
      resetButton.className='resetProgress';
      resetButton.textContent='↻ SPIELSTAND JETZT ZURÜCKSETZEN';
      close.insertAdjacentElement('afterend',resetButton);
    }
    resetButton.onclick=()=>{
      const ok=window.confirm('Wirklich den kompletten Benjamin-Spielstand löschen? Münzen, Upgrades, Welten und Missionen werden zurückgesetzt.');
      if(!ok)return;
      try{
        const keys=[];
        for(let i=0;i<localStorage.length;i++){
          const key=localStorage.key(i);
          if(key && (/^benjamin/i.test(key) || /challenge/i.test(key))) keys.push(key);
        }
        keys.forEach(key=>localStorage.removeItem(key));
        localStorage.removeItem('benjaminHighwurf_v2');
        localStorage.removeItem('benjaminChallenge_v1');
        localStorage.setItem('benjamin_v2_reset_done','1');
        if(localStorage.getItem('benjaminHighwurf_v2')!==null || localStorage.getItem('benjaminChallenge_v1')!==null){
          throw new Error('Spielstand konnte nicht gelöscht werden');
        }
        window.location.reload();
      }catch(error){
        resetButton.textContent='FEHLER: SPEICHER NICHT ZUGÄNGLICH';
        resetButton.disabled=true;
        alert('Der Browser hat den lokalen Speicher blockiert. Öffne die Website in einem normalen Browserfenster und erlaube Website-Daten.');
      }
    };
  }
})();