window.benjaminIntroMusic=(function(){
  var a=null;
  var names=[
    "Roblox-story-2026-12-15-19-32-In-dieser-Stadt-ist-jeder-ein-Ben-ja-min-jeder-w.mp3",
    "roblox-story.mp3",
    "Roblox-story.mp3",
    "intro.mp3"
  ];
  function ensure(){
    if(a)return a;
    a=new Audio();
    a.preload="auto";
    return a;
  }
  function play(){
    try{
      var x=ensure();
      var i=0;
      function tryNext(){
        if(i>=names.length)return;
        x.src=names[i++];
        x.currentTime=0;
        var p=x.play();
        if(p&&p.catch)p.catch(function(){tryNext();});
      }
      tryNext();
    }catch(e){}
  }
  function stop(){
    try{if(!a)return;a.pause();a.currentTime=0;}catch(e){}
  }
  return{play:play,stop:stop};
})();
