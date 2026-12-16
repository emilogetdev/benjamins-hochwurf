// Zuverlässige, selbst erzeugte Intro-Musik (keine externe MP3-Datei nötig).
window.benjaminIntroMusic = (() => {
  let audio = null;
  let source = null;
  let master = null;

  function buildTrack() {
    const sampleRate = 22050;
    const duration = 16;
    const buffer = audio.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);
    const melody = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
    const bass = [130.81,130.81,164.81,164.81,174.61,174.61,146.83,146.83];
    for (let i=0;i<data.length;i++) {
      const t=i/sampleRate;
      const beat=Math.floor(t/0.25);
      const local=(t%0.25)/0.25;
      const m=melody[beat%melody.length];
      const b=bass[Math.floor(t/0.5)%bass.length];
      const env=Math.min(1,local*12)*Math.max(0,1-local);
      const lead=(Math.sin(2*Math.PI*m*t)+0.28*Math.sin(4*Math.PI*m*t))*0.105*env;
      const low=Math.sin(2*Math.PI*b*t)*0.12*(0.5+0.5*Math.sin(2*Math.PI*2*t));
      const kickPhase=t%0.5;
      const kick=Math.sin(2*Math.PI*(75-35*kickPhase)*t)*0.18*Math.exp(-kickPhase*18);
      const hat=(Math.random()*2-1)*0.018*Math.exp(-((t%0.25)*35));
      data[i]=Math.max(-0.8,Math.min(0.8,lead+low+kick+hat));
    }
    return buffer;
  }

  function play() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audio) {
        audio = new AudioContext();
        master = audio.createGain();
        master.gain.value = 0.42;
        master.connect(audio.destination);
      }
      if (audio.state === 'suspended') audio.resume();
      stopSource();
      source = audio.createBufferSource();
      source.buffer = buildTrack();
      source.loop = true;
      source.connect(master);
      source.start(0);
    } catch (e) { console.warn('Intro-Musik konnte nicht gestartet werden', e); }
  }

  function stopSource() {
    if (source) {
      try { source.stop(); } catch (e) {}
      try { source.disconnect(); } catch (e) {}
      source = null;
    }
  }

  function stop() {
    stopSource();
  }
  return { play, stop };
})();
