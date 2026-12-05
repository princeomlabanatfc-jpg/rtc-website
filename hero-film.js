(() => {
  const film = document.getElementById('rtc-film');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const choice = document.querySelector('.sound-choice');
  function setSound(enabled) {
    window.rtcSoundEnabled = enabled;
    document.querySelectorAll('video,audio').forEach(media => { media.muted = !enabled; });
  }
  const saved = sessionStorage.getItem('rtc-sound');
  setSound(saved === 'on');
  choice.hidden = saved !== null;
  choice.addEventListener('click', event => {
    const value = event.target.dataset.sound;
    if (!value) return;
    sessionStorage.setItem('rtc-sound', value);
    setSound(value === 'on');
    choice.hidden = true;
    syncFilm();
  });
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLMediaElement) event.target.muted = !window.rtcSoundEnabled;
  }, true);
  let visible = false;
  function syncFilm() {
    if (visible && !document.hidden && !motion.matches && !navigator.connection?.saveData) {
      film.play().catch(() => {});
    } else film.pause();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncFilm();
  }).observe(film);
  motion.addEventListener('change', syncFilm);
  document.addEventListener('visibilitychange', syncFilm);

  document.querySelectorAll('.fc').forEach(card => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');
    card.addEventListener('click', () => {
      card.setAttribute('aria-expanded', String(card.classList.toggle('flipped')));
    });
    card.addEventListener('keydown', event => {
      if (['Enter', ' '].includes(event.key)) { event.preventDefault(); card.click(); }
    });
  });

  const active = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) active.add(entry.target);
      else active.delete(entry.target);
    }
  }, { threshold: .4 });
  const idleUntil = new WeakMap();
  const tracks = '.gg,.eg,.pgrid,.mg,.lg,.chef-grid,.tg3-grid,.cg,.faq-list';
  for (const track of document.querySelectorAll(tracks)) {
    track.classList.add('card-track');
    track.tabIndex = 0;
    track.setAttribute('aria-label', track.closest('section').querySelector('h2').textContent);
    observer.observe(track);
    for (const type of ['wheel','pointerdown','keydown','scroll']) {
      track.addEventListener(type, () => idleUntil.set(track, Date.now() + (type === 'scroll' ? 4000 : 12000)), { passive: true });
    }
    const controls = document.createElement('div');
    controls.className = 'track-controls';
    for (const [step,label,arrow] of [[-1,'Previous','←'],[1,'Next','→']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = arrow;
      button.setAttribute('aria-label', label + ' · ' + track.getAttribute('aria-label'));
      button.onclick = () => {
        idleUntil.set(track, Date.now()+12000);
        advance(track, step);
      };
      controls.append(button);
    }
    track.after(controls);
  }
  function advance(track, step) {
    const cards = Array.from(track.children).filter(card => card.offsetWidth);
    if (!cards.length || track.scrollWidth <= track.clientWidth + 2) return;
    const distance = cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    let left = track.scrollLeft + step * distance;
    if (step > 0 && track.scrollLeft >= track.scrollWidth - track.clientWidth - 3) left = 0;
    if (step < 0 && track.scrollLeft <= 2) left = track.scrollWidth;
    track.scrollTo({left, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  setInterval(() => {
    if (motion.matches || document.hidden) return;
    for (const track of active) {
      if (track.matches(':hover,:focus-within') || Date.now() < (idleUntil.get(track) || 0)) continue;
      advance(track, 1);
    }
  }, 6000);
  const slides = [...document.querySelectorAll('.ais .ai')];
  let slide = 0;
  setInterval(() => {
    const box = slides[0]?.parentElement.getBoundingClientRect();
    if (!box?.height || box.bottom < 0 || box.top > innerHeight || document.hidden || motion.matches) return;
    slides[slide].classList.remove('ac');
    slide = (slide + 1) % slides.length;
    slides[slide].classList.add('ac');
  }, 4200);
})();
