// Spielt die originale Roblox-Story-MP3 aus diesem Repository.
window.benjaminIntroMusic = (() => {
  const track = new Audio("./Roblox-story-2026-12-15-19-32-In-dieser-Stadt-ist-jeder-ein-Ben-ja-min-jeder-w%20(1).mp3");
  track.preload = "auto";
  track.loop = false;
  track.volume = 0.85;

  function play() {
    track.currentTime = 0;
    const result = track.play();
    if (result && typeof result.catch === "function") {
      result.catch(error => console.warn("Intro-Audio konnte nicht abgespielt werden:", error));
    }
  }

  function stop() {
    track.pause();
    track.currentTime = 0;
  }

  return { play, stop };
})();
