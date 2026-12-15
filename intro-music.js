// Intro-Musik für Benjamins Hochwerf-Simulator (Web Audio)
window.benjaminIntroMusic = (function () {
  let audioCtx = null;
  let nodes = [];

  function ensureCtx() {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function stop() {
    nodes.forEach(n => { try { n.stop(); } catch (e) {} });
    nodes = [];
  }

  function play() {
    try {
      const ctx = ensureCtx();
      stop();
      const t0 = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.09, t0);
      master.gain.setValueAtTime(0.09, t0 + 13.5);
      master.gain.exponentialRampToValueAtTime(0.001, t0 + 15.5);
      master.connect(ctx.destination);

      const melody = [
        [0.0, 392, 0.28], [0.3, 440, 0.28], [0.6, 494, 0.28], [0.9, 523, 0.4],
        [1.4, 494, 0.25], [1.7, 440, 0.25], [2.0, 392, 0.35],
        [2.5, 349, 0.25], [2.8, 392, 0.25], [3.1, 440, 0.45],
        [3.8, 523, 0.3], [4.15, 587, 0.3], [4.5, 659, 0.45],
        [5.1, 587, 0.25], [5.4, 523, 0.35],
        [5.9, 440, 0.2], [6.15, 494, 0.2], [6.4, 523, 0.2], [6.65, 587, 0.35],
        [7.2, 659, 0.25], [7.5, 698, 0.25], [7.8, 784, 0.35], [8.25, 880, 0.4],
        [8.8, 784, 0.3], [9.15, 698, 0.3], [9.5, 659, 0.35],
        [10.1, 523, 0.35], [10.5, 494, 0.35], [10.9, 440, 0.4],
        [11.5, 523, 0.2], [11.75, 587, 0.2], [12.0, 659, 0.2], [12.25, 784, 0.35],
        [12.7, 659, 0.25], [13.0, 587, 0.25], [13.3, 523, 0.5], [13.9, 392, 0.6]
      ];

      melody.forEach(([when, freq, dur]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0 + when);
        g.gain.setValueAtTime(0.0001, t0 + when);
        g.gain.exponentialRampToValueAtTime(0.7, t0 + when + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + when + dur);
        osc.connect(g); g.connect(master);
        osc.start(t0 + when);
        osc.stop(t0 + when + dur + 0.05);
        nodes.push(osc);
      });

      [[0, 196], [2.5, 175], [5.0, 196], [7.5, 220], [10.5, 175], [13.0, 196]].forEach(([when, freq]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0 + when);
        g.gain.setValueAtTime(0.0001, t0 + when);
        g.gain.exponentialRampToValueAtTime(0.35, t0 + when + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + when + 1.2);
        osc.connect(g); g.connect(master);
        osc.start(t0 + when);
        osc.stop(t0 + when + 1.3);
        nodes.push(osc);
      });
    } catch (e) {}
  }

  return { play, stop };
})();
