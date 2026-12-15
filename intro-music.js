// Echter Intro-Voiceover – Datei: intro.mp3 im gleichen Ordner
window.benjaminIntroMusic = (function () {
  let audio = null;
  function ensure() {
    if (audio) return audio;
    audio = new Audio("intro.mp3");
    audio.preload = "auto";
    return audio;
  }
  function play() {
    try {
      const a = ensure();
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function stop() {
    try {
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {}
  }
  return { play: play, stop: stop };
})();
