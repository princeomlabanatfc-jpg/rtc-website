(() => {
  const film = document.getElementById('rtc-film');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const choice = document.querySelector('.sound-choice');
  function setSound(enabled) {
    window.rtcSoundEnabled = enabled;
    document.querySelectorAll('video,audio').forEach(media => { media.muted = !enabled; });
  }
  let saved = null;
  try { saved = sessionStorage.getItem('rtc-sound'); } catch {}
  // Retire credentials created by earlier browser-only accounts on this device.
  try {
    localStorage.removeItem('rtcSession');
    const records = JSON.parse(localStorage.getItem('rtcUsers') || '[]');
    if (Array.isArray(records) && records.some(record => record && 'password' in record)) {
      for (const record of records) if (record) delete record.password;
      localStorage.setItem('rtcUsers', JSON.stringify(records));
    }
  } catch {}
  const draft = document.getElementById('event-review');
  document.getElementById('copy-review').addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    if (!draft.value.trim()) { draft.focus(); status.textContent = 'Enter your review first.'; return; }
    try {
      await navigator.clipboard.writeText(draft.value.trim());
      status.textContent = 'Copied. Open Google, choose your stars and paste your review.';
    } catch { draft.select(); status.textContent = 'Your review is selected. Use Copy on your device.'; }
  });
  setSound(saved === 'on');
  if (saved === null) {
    const intro = document.querySelector('.intro-mark');
    const showChoice = () => { if (saved === null && !choice.open) choice.showModal(); };
    if (motion.matches) showChoice();
    else intro.addEventListener('animationend', event => {
      if (event.animationName === 'intro-exit') showChoice();
    });
    // Also works if the intro animation ended before this deferred file loaded.
    if (!motion.matches) setTimeout(() => { if (saved === null) showChoice(); }, 2700);
  }
  choice.addEventListener('cancel', event => event.preventDefault());
  choice.addEventListener('click', event => {
    const value = event.target.dataset.sound;
    if (!value) return;
    try { sessionStorage.setItem('rtc-sound', value); } catch {}
    setSound(value === 'on');
    saved = value;
    choice.close();
    syncFilm();
  });
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLMediaElement && !window.rtcSoundEnabled) event.target.muted = true;
  }, true);
  let visible = false;
  function syncFilm() {
    if (visible && !document.hidden && !motion.matches && !navigator.connection?.saveData) {
      film.play().catch(() => { if (!film.muted && visible) { film.muted = true; film.play().catch(() => {}); } });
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
  }, { threshold: .05 });
  const idleUntil = new WeakMap();
  const tracks = '.gg,.eg,.pgrid,.mg,.lg,.chef-grid,.tg3-grid,.cg,.faq-list,.wtr,.gfl,.mts,.faq-cats';
  for (const track of document.querySelectorAll(tracks)) {
    const compact = track.matches('.gfl,.mts,.faq-cats');
    track.classList.add(compact ? 'chip-track' : 'card-track');
    let drag = null;
    let suppressClick = false;
    track.addEventListener('pointerdown', e => {
      suppressClick = false;
      if (e.pointerType === 'mouse' && e.button === 0) drag = {x:e.clientX, left:track.scrollLeft};
    });
    track.addEventListener('pointermove', e => {
      if (!drag || !e.buttons) { drag = null; return; }
      const dx = e.clientX - drag.x;
      if (!suppressClick && Math.abs(dx) < 6) return;
      suppressClick = true;
      track.setPointerCapture(e.pointerId);
      track.style.scrollSnapType = 'none';
      track.scrollLeft = drag.left - dx;
    });
    const finishDrag = () => { drag = null; track.style.scrollSnapType = ''; };
    track.addEventListener('pointerup', finishDrag);
    track.addEventListener('pointercancel', finishDrag);
    track.addEventListener('click', e => {
      if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    track.tabIndex = 0;
    track.setAttribute('aria-label', track.closest('section').querySelector('h2').textContent);
    observer.observe(track);
    for (const type of ['wheel','pointerdown','keydown','touchend','pointerup']) {
      track.addEventListener(type, () => idleUntil.set(track, Date.now() + 4000), { passive: true });
    }
    if (track.matches('.faq-cats')) continue;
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
    function updateControls() { controls.hidden = track.scrollWidth <= track.clientWidth + 2; }
    new ResizeObserver(updateControls).observe(track);
    new MutationObserver(updateControls).observe(track, {childList:true, subtree:true, attributes:true, attributeFilter:['class','hidden']});
    updateControls();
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
  // Reverse at the ends so filtered and interactive cards stay in DOM order.
  const drift = new WeakMap();
  let previous = 0;
  function glide(now) {
    const elapsed = Math.min(48, now - (previous || now));
    previous = now;
    if (!document.hidden && !motion.matches && !choice.open) {
      for (const track of active) {
        const limit = track.scrollWidth - track.clientWidth;
        if (limit < 2 || track.matches(':active') || track.querySelector(':focus-visible,.flipped,.faq-item.open') ||
            Date.now() < (idleUntil.get(track) || 0)) continue;
        const state = drift.get(track) || {direction:1, remainder:0};
        if (track.scrollLeft >= limit - 1) state.direction = -1;
        if (track.scrollLeft <= 1) state.direction = 1;
        state.remainder += elapsed * (track.classList.contains('chip-track') ? .032 : .064);
        const step = Math.floor(state.remainder);
        state.remainder -= step;
        if (step) track.scrollLeft += state.direction * step;
        drift.set(track, state);
      }
    }
    requestAnimationFrame(glide);
  }
  requestAnimationFrame(glide);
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
