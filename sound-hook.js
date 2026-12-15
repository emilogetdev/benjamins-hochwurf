// Bindet Intro-Musik an die Buttons (nach game.js)
(function () {
  function stopMusic() {
    try { window.benjaminIntroMusic && window.benjaminIntroMusic.stop(); } catch (e) {}
  }
  function playMusic() {
    try { window.benjaminIntroMusic && window.benjaminIntroMusic.play(); } catch (e) {}
  }

  const startBtn = document.getElementById('introStart');
  const skipBtn = document.getElementById('skipIntro');
  const intro = document.getElementById('intro');

  if (startBtn) {
    startBtn.addEventListener('click', function () {
      playMusic();
    });
  }
  if (skipBtn) {
    skipBtn.addEventListener('click', function () {
      stopMusic();
    });
  }

  // Musik stoppen, wenn Intro ausgeblendet wird
  if (intro && typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(function () {
      if (intro.style.display === 'none') stopMusic();
    });
    obs.observe(intro, { attributes: true, attributeFilter: ['style'] });
  }
})();
