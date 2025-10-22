const audioPlayer = document.querySelector('#audio-player');
const playPauseIcon = document.querySelector('.play-pause-img');
const volumeSlider = document.querySelector('.volume-slider');
const previousBtn = document.querySelector('.previous-button');
const nextBtn = document.querySelector('.next-button');
const trackDetails = document.querySelector('.track-details');
const albumCover = document.querySelector('.album-cover');
const body = document.body;


const tracks = [
  { src: 'assets/tracks/track1.mp3', title: 'Zormizor(Asabone)', artist: 'DopeNation', cover: 'assets/images/track1.png' },
  { src: 'assets/tracks/track2.mp3', title: 'Puul', artist: 'Lasmid', cover: 'assets/images/track2.png' },
  { src: 'assets/tracks/track3.mp3', title: 'Paris', artist: 'King Promise', cover: 'assets/images/track3.png' },
  { src: 'assets/tracks/track4.mp3', title: 'For The Popping(Apicki)', artist: 'King Paluta', cover: 'assets/images/track4.png' },
];

let currentTrackIndex = 0; 


function updateTrack() {
  const currentTrack = tracks[currentTrackIndex];
  audioPlayer.src = currentTrack.src;
  trackDetails.innerHTML = `<h3>${currentTrack.title}</h3><p>${currentTrack.artist}</p>`;
  albumCover.src = currentTrack.cover;

  body.style.backgroundImage = `url(${currentTrack.cover})`;
  body.style.backgroundSize = 'cover';
  body.style.backgroundPosition = 'center';
}

playPauseIcon.addEventListener('click', () => {
  if (audioPlayer.paused) {
    audioPlayer.play();
    playPauseIcon.src = 'assets/icons/pause.png'; 
  } else {
    audioPlayer.pause();
    playPauseIcon.src = 'assets/icons/play.png'; 
  }
});


volumeSlider.addEventListener('input', () => {
  audioPlayer.volume = volumeSlider.value / 100;
});


previousBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  updateTrack();
  audioPlayer.play();
  playPauseIcon.src = 'assets/icons/pause.png'; 
});


nextBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  updateTrack();
  audioPlayer.play(); 
  playPauseIcon.src = 'assets/icons/pause.png'; 
});

audioPlayer.addEventListener('ended', () => {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length; 
  updateTrack();
  audioPlayer.play();
  playPauseIcon.src = 'assets/icons/pause.png'; 
});

// Initialize the first track
updateTrack();
