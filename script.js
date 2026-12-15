const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const audios = [];

document.querySelectorAll('.track').forEach(track => {
  const audio = new Audio(track.dataset.src);
  audio.preload = 'metadata';
  audios.push(audio);

  const btn = track.querySelector('.playBtn');
  const seek = track.querySelector('.seek');
  const time = track.querySelector('.time');
  const msg = track.querySelector('.msg');

  btn.addEventListener('click', () => {
    if (audio.paused) {
      audios.forEach(a => { if (a !== audio) a.pause(); }); // one sound at a time
      audio.play();
    } else {
      audio.pause();
    }
  });
  audio.addEventListener('play', () => { btn.textContent = 'Pause'; });
  audio.addEventListener('pause', () => { btn.textContent = 'Play'; });
  audio.addEventListener('ended', () => { seek.value = 0; time.textContent = '0:00'; });
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
    time.textContent = fmt(audio.currentTime);
  });
  seek.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  });
  audio.addEventListener('error', () => { msg.hidden = false; });
});
