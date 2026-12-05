(() => {
  const film = document.getElementById('rtc-film');
  const button = document.querySelector('.film-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let wantsPlayback = !motion.matches && !navigator.connection?.saveData;
  let inView = false;

  function syncPlayback() {
    if (wantsPlayback && inView && !document.hidden) {
      film.play().catch(() => { button.textContent = 'Play background video'; });
    } else {
      film.pause();
    }
  }

  button.hidden = false;
  film.addEventListener('play', () => { button.textContent = 'Pause background video'; });
  film.addEventListener('pause', () => { button.textContent = 'Play background video'; });
  button.addEventListener('click', () => {
    wantsPlayback = film.paused;
    syncPlayback();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(film);
  motion.addEventListener('change', () => {
    wantsPlayback = !motion.matches && !navigator.connection?.saveData;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
})();
