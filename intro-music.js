// Echter Intro-Voiceover (setzt audio-part-*.js voraus)
window.benjaminIntroMusic = (function () {
  let audio = null;
  function ensure() {
    if (audio) return audio;
    const parts = window.__INTRO_B64_PARTS || [];
    if (!parts.length) {
      console.warn('Intro-Audio-Chunks fehlen');
      return null;
    }
    // Parts in order 0..n
    const ordered = [];
    for (let i = 0; i < parts.length; i++) ordered.push(parts[i] || '');
    const b64 = ordered.join('');
    audio = new Audio('data:audio/mpeg;base64,' + b64);
    audio.preload = 'auto';
    return audio;
  }
  function play() {
    try {
      const a = ensure();
      if (!a) return;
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
