//console.log("Welcome to Spotify");

//initialise the varialbles
let songIndex = 0;
let audioElement = new Audio("Music/mp3.mp3");
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");

let songs = [
  {
    songName: "American Venom",
    filePath: "Music/2.mp3",
    coverPath: "covers/1.jpg",
  },
];
audioElement.volume = 1;
audioElement.play();

//Handle play/pause click
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
  }
});

//Listen to
audioElement.addEventListener("timeupdate", () => {
  //Update seekbar
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myProgressBar.vlaue = progress;
});

myProgressBar.addEventListener =
  ("change",
  () => {
    audioElement.currentTime = myProgressBar.vlaue * audioElement;
  });
