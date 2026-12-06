(() => {
  const film = document.getElementById('rtc-film');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const choice = document.querySelector('.sound-choice');
  function setSound(enabled) {
    window.rtcSoundEnabled = enabled;
    document.querySelectorAll('video:not(.event-film video),audio').forEach(media => { media.muted = media === film || !enabled; });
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
    if (event.target instanceof HTMLMediaElement && !event.target.closest('.event-film') && !window.rtcSoundEnabled) event.target.muted = true;
  }, true);
  let visible = false;
  let filmLoaded = false;
  function syncFilm() {
    if (visible && !document.hidden && !motion.matches && !navigator.connection?.saveData) {
      if (!filmLoaded) {
        for (const source of film.querySelectorAll('source[data-src]')) source.src = source.dataset.src;
        filmLoaded = true;
        film.load();
      }
      film.play().catch(() => { if (!film.muted && visible) { film.muted = true; film.play().catch(() => {}); } });
    } else film.pause();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncFilm();
  }).observe(film);
  motion.addEventListener('change', syncFilm);
  navigator.connection?.addEventListener('change', syncFilm);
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
    scheduleGlide();
  }, { threshold: .05 });
  const idleUntil = new WeakMap();
  const tracks = '.eg,.pgrid,.mg,.lg,.tg3-grid,.cg,.faq-list,.wtr,.mts,.faq-cats';
  for (const track of document.querySelectorAll(tracks)) {
    const compact = track.matches('.mts,.faq-cats');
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
    if (!compact) observer.observe(track);
    for (const type of ['wheel','pointerdown','keydown','touchend','pointerup']) {
      track.addEventListener(type, () => idleUntil.set(track, Date.now() + 4000), { passive: true });
    }
  }
  // Reverse at the ends so filtered and interactive cards stay in DOM order.
  const drift = new WeakMap();
  let previous = 0;
  let frame = 0;
  function scheduleGlide() {
    if (!frame && active.size && !document.hidden && !motion.matches && !choice.open)
      frame = requestAnimationFrame(glide);
  }
  function glide(now) {
    frame = 0;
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
    scheduleGlide();
  }
  document.addEventListener('visibilitychange',scheduleGlide);
  motion.addEventListener('change',scheduleGlide);
  choice.addEventListener('close',scheduleGlide);
  const slides = [...document.querySelectorAll('.ais .ai')];
  let slide = 0;
  let slideTimer, slidesVisible = false;
  function syncSlides() {
    clearInterval(slideTimer);
    if (!slidesVisible || document.hidden || motion.matches) return;
    slideTimer = setInterval(() => {
      slides[slide].classList.remove('ac');
      slide = (slide + 1) % slides.length;
      slides[slide].classList.add('ac');
    }, 4200);
  }
  new IntersectionObserver(([entry]) => { slidesVisible = entry.isIntersecting; syncSlides(); }).observe(slides[0].parentElement);
  document.addEventListener('visibilitychange',syncSlides);
  motion.addEventListener('change',syncSlides);
})();

(() => {
  const rail = document.querySelector('.film-rail');
  const cards = [...rail.querySelectorAll('.event-film')];
  const previous = document.getElementById('film-previous');
  const next = document.getElementById('film-next');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function move(direction) {
    const left = rail.getBoundingClientRect().left;
    const offsets = cards.map(card => card.getBoundingClientRect().left - left);
    const delta = direction > 0 ? offsets.find(x => x > 3) : offsets.reverse().find(x => x < -3);
    if (delta !== undefined) rail.scrollBy({left:delta, behavior:reduceMotion.matches ? 'instant' : 'smooth'});
  }
  function updateButtons() {
    previous.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', updateButtons, {passive:true});
  new ResizeObserver(updateButtons).observe(rail);
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  const videos = cards.map(card => card.querySelector('video'));
  const hero = document.getElementById('rtc-film');
  const soundDialog = document.querySelector('.sound-choice');
  let photosReady = false;
  let inView = false;
  let near = false;
  let current = null;
  let userPaused = null;
  let generation = 0;
  let settleTimer;
  // Keep all native play controls available. Only warm the next film.
  let prepared = null;
  function release(video) {
    if (!video || video === current || video === prepared) return;
    video.preload = 'none';
    video.load();
  }
  function prepareNext() {
    const index = current ? videos.indexOf(current) + 1 : 0;
    const upcoming = photosReady && near && !document.hidden && !navigator.connection?.saveData
      ? videos[index] : null;
    if (upcoming === prepared) return;
    const old = prepared;
    prepared = upcoming;
    release(old);
    if (prepared && prepared.paused) prepared.preload = 'metadata';
  }
  function activate(video) {
    const old = current;
    current = video;
    ++generation;
    if (old && old !== video) {
      old.pause();
      release(old);
    }
    prepareNext();
  }
  function selectedVideo() {
    const left = rail.getBoundingClientRect().left;
    return videos.reduce((best, video) => Math.abs(video.getBoundingClientRect().left-left)
      < Math.abs(best.getBoundingClientRect().left-left) ? video : best);
  }
  function start(video) {
    activate(video);
    const token = generation;
    video.muted = !window.rtcSoundEnabled;
    video.play().catch(error => {
      if (error.name !== 'NotAllowedError' || generation !== token || video.muted) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  }
  function selectFilm(fromScroll = false) {
    if (!inView || document.hidden || soundDialog.open) {
      if (current) activate(null);
      return;
    }
    if (!photosReady || (current && !fromScroll)) return;
    const video = selectedVideo();
    if (video === current || video === userPaused) return;
    userPaused = null;
    start(video);
  }
  videos.forEach((video, index) => {
    const card = cards[index];
    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'film-play';
    playButton.textContent = '▶';
    playButton.setAttribute('aria-label', 'Play event film ' + (index + 1));
    card.insertBefore(playButton, video);
    playButton.addEventListener('click', () => {
      clearTimeout(settleTimer);
      userPaused = null;
      start(video);
    });
    video.addEventListener('play', () => { playButton.hidden = !video.paused; });
    for (const event of ['pause','emptied','ended']) {
      video.addEventListener(event, () => { playButton.hidden = !video.paused; });
    }
    video.addEventListener('pause', () => {
      if (current === video && video.paused && !video.ended) userPaused = video;
    });
    video.addEventListener('play', () => {
      if (video.paused) return;
      clearTimeout(settleTimer);
      if (current !== video) activate(video);
      userPaused = null;
    });
    video.addEventListener('ended', () => {
      const following = videos[index + 1];
      if (current !== video || !following || document.hidden || !inView) return;
      const box = following.getBoundingClientRect();
      const viewport = rail.getBoundingClientRect();
      if (box.left < viewport.left || box.right > viewport.right + 1) {
        rail.scrollBy({left:box.left - viewport.left, behavior:'instant'});
      }
      start(following);
    });
  });
  rail.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => selectFilm(true), 150);
  }, {passive:true});
  soundDialog.addEventListener('close', () => selectFilm());
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    selectFilm();
  }, {threshold:0.25}).observe(rail);
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    prepareNext();
  }, {rootMargin:'350px 0px'}).observe(rail);
  document.addEventListener('visibilitychange', () => { selectFilm(); prepareNext(); });
  async function loadPhotos() {
    photoPhaseStarted = true;
    const jobs = new Map();
    function queue(url, apply) {
      if (!jobs.has(url)) jobs.set(url, []);
      jobs.get(url).push(apply);
    }
    for (const img of document.querySelectorAll('img[data-photo]')) {
      queue(img.dataset.photo, () => { img.src = img.dataset.photo; });
    }
    for (const item of allItems()) queue(item.img, () => {});
    for (const video of videos) queue(video.dataset.poster, () => { video.poster = video.dataset.poster; });
    const items = jobs.entries();
    async function worker() {
      for (const [url, apply] of items) {
        if (document.hidden) await new Promise(resolve => document.addEventListener('visibilitychange',resolve,{once:true}));
        const image = new Image();
        await new Promise(done => { image.onload = image.onerror = done; image.src = url; });
        apply.forEach(fn => fn());
      }
    }
    await Promise.all([worker(),worker(),worker()]);
    photosReady = true;
    selectFilm();
    prepareNext();
  }
  let started = false;
  function startPhotos() {
    if (started) return;
    started = true;
    clearTimeout(fallback);
    loadPhotos();
  }
  const fallback = setTimeout(startPhotos, 4500);
  hero.addEventListener('loadeddata',startPhotos,{once:true});
  hero.addEventListener('error',startPhotos,{once:true});
  if (hero.readyState >= 2 || hero.error || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) startPhotos();
  updateButtons();
})();
