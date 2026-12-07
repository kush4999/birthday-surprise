(() => {
  const C = window.SITE_CONFIG;
  const A = window.ART;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  document.title = C.pageTitle;

  /* ---------- fill content from config ---------- */
  $('#hey-text').textContent = C.ask.hello || '';
  $('#btn-yes').textContent = C.ask.yes;
  $('#btn-no').textContent = C.ask.no;
  $('#btn-retry').textContent = C.ask.tryAgain;

  $('#g1').textContent = C.greeting.line1;
  $('#g2').textContent = C.greeting.line2;
  $('#clickme-text').textContent = C.greeting.button;

  $('#menu-title').textContent = C.menu.title;
  $('#gift-camera').innerHTML = A.camera;
  $('#gift-envelope').innerHTML = A.envelope;
  $('#gift-cassette').innerHTML = A.cassette;

  $('#main-photo').src = C.photos.mainPhoto;
  $('#message-title').textContent = C.photos.messageTitle || '';
  $('#message-inner').innerHTML = C.photos.message.map((l) => `<p>${esc(l)}</p>`).join('');

  const collage = $('#collage');
  C.photos.collage.forEach((src, i) => {
    const fig = document.createElement('figure');
    fig.className = 'polaroid';
    fig.style.setProperty('--r', `${((i * 37) % 9) - 4}deg`);
    fig.style.setProperty('--d', `${i * 90}ms`);
    fig.innerHTML = `<img src="${src}" alt="" />`;
    fig.addEventListener('click', () => openLightbox(i));
    collage.appendChild(fig);
  });

  /* ---------- photo viewer ---------- */
  const lb = $('#lightbox');
  const lbImg = $('#lb-img');
  const photos = C.photos.collage;
  let lbIndex = 0;
  function showPhoto(i) {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.classList.remove('in'); void lbImg.offsetWidth;
    lbImg.src = photos[lbIndex];
    lbImg.classList.add('in');
  }
  function openLightbox(i) {
    showPhoto(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }
  $('#lb-prev').addEventListener('click', (e) => { e.stopPropagation(); showPhoto(lbIndex - 1); });
  $('#lb-next').addEventListener('click', (e) => { e.stopPropagation(); showPhoto(lbIndex + 1); });
  $('#lb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
    else if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    else if (e.key === 'Escape') closeLightbox();
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  $('#track-label').textContent = C.music.label;

  $('#lt1').textContent = C.letter.titleTop;
  $('#lt2').textContent = C.letter.titleBottom;
  $('#letter-photo').src = C.letter.photo;
  $('#signoff').textContent = C.letter.signOff;

  /* ---------- bears ---------- */
  const askBears = $('#ask-bears');
  const setAskBears = (mode) => {
    askBears.innerHTML = mode === 'no'
      ? `<div class="angry" aria-label="sad, angry and crying pups"><div class="a-side l">${A.pup('sad')}</div><div class="a-main">${A.pup('angry')}</div><div class="a-side r">${A.pup('crying')}</div></div>`
      : `<div class="bear bob">${A.pup('happy', { box: true })}</div><div class="bird bob d2">${A.bird({ wave: true })}</div>`;
  };
  setAskBears('yes');

  $('#bday-bears').innerHTML = `<div class="bird bob">${A.bird({ hat: true, closed: true })}</div><div class="cake">${A.cake(C.greeting.cakeText)}</div><div class="bear bob d2">${A.pup('happy', { hat: true, wave: true })}</div>`;
  $('#collage-bears-left').innerHTML = `<div class="bear">${A.pup('closed')}</div><div class="bird">${A.bird()}</div>`;
  $('#collage-bears-right').innerHTML = `<div class="bird bob">${A.bird({ wave: true })}</div><div class="bear bob d2">${A.pup('happy', { wave: true })}</div>`;
  $('#player-bear').innerHTML = `<div class="bear">${A.pup('closed')}</div><span class="note n1">♪</span><span class="note n2">♫</span><span class="note n3">♪</span>`;

  /* ---------- party decor on the first screen ---------- */
  {
    const gifts = [
      ['#d62b2b', '#ffd23f', 'g1'], ['#ffd23f', '#d62b2b', 'g2'], ['#9ccff0', '#d62b2b', 'g3'],
    ].map(([b, r, k]) => `<div class="gift-box ${k}">${A.gift(b, r)}</div>`).join('');
    const clouds = ['c1', 'c2', 'c3'].map((k) => `<div class="cloud ${k}">${A.cloud}</div>`).join('');
    const house = `<div class="doghouse">${A.doghouse}</div>`;
    const sc = ['#d62b2b', '#1b1b1b', '#ffd23f', '#3b8fd9'];
    const sprinkles = Array.from({ length: window.innerWidth < 700 ? 18 : 34 }, (_, i) =>
      `<i style="left:${Math.random() * 98}%;top:${10 + Math.random() * 86}%;--c:${sc[i % 4]};--r:${Math.random() * 180}deg;animation-delay:${(Math.random() * 4).toFixed(2)}s"></i>`).join('');
    $('#ask-party').innerHTML = `${clouds}<div class="sprinkles">${sprinkles}</div>${gifts}${house}`;
  }

  /* ---------- scattered stars ---------- */
  $$('.stars').forEach((layer) => {
    const n = window.innerWidth < 700 ? 12 : 20;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.textContent = ['♪', '★', '♥', '♫', '✶'][i % 5];
      s.className = ['ink', 'gold', 'red', 'ink', 'blue'][i % 5];
      s.style.left = `${Math.random() * 96}%`;
      s.style.top = `${Math.random() * 94}%`;
      s.style.fontSize = `${14 + Math.random() * 22}px`;
      s.style.animationDelay = `${Math.random() * 3}s`;
      layer.appendChild(s);
    }
  });

  /* ---------- typewriter ---------- */
  let typeTimer;
  function type(el, text, speed = 45) {
    clearInterval(typeTimer);
    el.innerHTML = '';
    const chars = [...text];
    let i = 0;
    return new Promise((res) => {
      typeTimer = setInterval(() => {
        if (chars[i] === '\n') el.innerHTML += '<br>';
        else el.innerHTML += esc(chars[i]);
        i++;
        if (i >= chars.length) { clearInterval(typeTimer); res(); }
      }, speed);
    });
  }

  /* ---------- navigation ---------- */
  let current = 's-ask';
  function go(id) {
    if (id === current) return;
    const from = document.getElementById(current);
    const to = document.getElementById(id);
    from.classList.remove('active');
    to.classList.add('active');
    to.scrollTop = 0;
    onLeave(current);
    current = id;
    onEnter(id);
  }

  function onEnter(id) {
    if (id === 's-bday') {
      const t = $('.bday-title');
      t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
      burstConfetti();
    }
    if (id === 's-collage') $$('.polaroid').forEach((f) => { f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; });
    if (id === 's-music') startSong();
    if (id === 's-letter') revealLetter();
  }
  function onLeave(id) {
    if (id === 's-collage') closeLightbox();
    if (id === 's-music') stopSong();
  }

  $$('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));

  /* ---------- ask screen ---------- */
  const askText = $('#ask-text');
  type(askText, `${C.ask.line1}\n${C.ask.line2}`, 40);

  $('#btn-yes').addEventListener('click', () => go('s-bday'));
  const askScreen = $('#s-ask');
  const askInner = $('.ask-inner');
  let swapTimer;
  // crossfade the ask content between the normal and the "no" state
  function setNoState(isNo) {
    clearTimeout(swapTimer);
    askInner.classList.add('fading');
    swapTimer = setTimeout(() => {
      askScreen.classList.toggle('is-no', isNo);
      $('#ask-buttons').classList.toggle('hidden', isNo);
      $('#retry-buttons').classList.toggle('hidden', !isNo);
      askText.classList.toggle('red', isNo);
      setAskBears(isNo ? 'no' : 'yes');
      askScreen.scrollTop = 0;
      askInner.classList.remove('fading');
      type(askText, isNo ? C.ask.noReply : `${C.ask.line1}\n${C.ask.line2}`, isNo ? 70 : 40);
    }, 280);
  }
  $('#btn-no').addEventListener('click', () => setNoState(true));
  $('#btn-retry').addEventListener('click', () => setNoState(false));

  $('#btn-clickme').addEventListener('click', () => go('s-menu'));

  /* ---------- confetti ---------- */
  function burstConfetti() {
    const box = $('#confetti');
    box.innerHTML = '';
    const colors = ['#d62b2b', '#ffd23f', '#3b8fd9', '#1b1b1b', '#ffffff'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = `${Math.random() * 1.2}s`;
      p.style.animationDuration = `${2.5 + Math.random() * 2}s`;
      p.style.setProperty('--x', `${Math.random() * 120 - 60}px`);
      box.appendChild(p);
    }
  }


  /* ---------- music ---------- */
  const yt = $('#yt');
  const playBtn = $('#ctl-play');
  let playing = false, progTimer, fakeProg = 0;
  function ytCmd(func, args = []) {
    try { yt.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); } catch (e) {}
  }

  /* Own file mode: set music.file in config.js (mp4 / webm / mp3) and it plays
     from the site itself — no YouTube, no ads. Falls back to YouTube otherwise. */
  const localFile = C.music.file;
  let vid = null;
  if (localFile) {
    vid = document.createElement('video');
    vid.src = localFile;
    vid.preload = 'metadata';
    vid.playsInline = true;
    vid.setAttribute('playsinline', '');
    if (C.music.cover) vid.poster = C.music.cover;
    vid.className = 'local-video';
    yt.replaceWith(vid);
    const fill = $('#progress-fill');
    const bar = $('.progress');
    vid.addEventListener('timeupdate', () => { if (vid.duration) fill.style.width = `${(vid.currentTime / vid.duration) * 100}%`; });
    vid.addEventListener('play', () => setPlaying(true));
    vid.addEventListener('pause', () => setPlaying(false));
    vid.addEventListener('ended', () => setPlaying(false));
    vid.addEventListener('click', () => (vid.paused ? vid.play() : vid.pause()));
    vid.addEventListener('dblclick', () => (vid.requestFullscreen || vid.webkitEnterFullscreen || (() => {})).call(vid));
    bar.classList.add('seekable');
    bar.addEventListener('click', (e) => {
      if (!vid.duration) return;
      const r = bar.getBoundingClientRect();
      vid.currentTime = ((e.clientX - r.left) / r.width) * vid.duration;
    });
  }

  function startSong() {
    if (vid) { vid.currentTime = 0; vid.play().catch(() => setPlaying(false)); return; }
    const origin = location.protocol.startsWith('http') ? `&origin=${encodeURIComponent(location.origin)}` : '';
    yt.src = `https://www.youtube-nocookie.com/embed/${C.music.youtubeId}?autoplay=1&enablejsapi=1&rel=0&playsinline=1${origin}`;
    setPlaying(true);
    fakeProg = 0;
    clearInterval(progTimer);
    progTimer = setInterval(() => {
      if (!playing) return;
      fakeProg = Math.min(100, fakeProg + 0.4);
      $('#progress-fill').style.width = `${fakeProg}%`;
    }, 1000);
  }
  function stopSong() {
    if (vid) { vid.pause(); return; }
    yt.src = 'about:blank'; setPlaying(false); clearInterval(progTimer);
  }
  function setPlaying(p) { playing = p; playBtn.textContent = p ? '❚❚' : '▶'; }
  playBtn.addEventListener('click', () => {
    if (vid) { vid.paused ? vid.play() : vid.pause(); return; }
    ytCmd(playing ? 'pauseVideo' : 'playVideo'); setPlaying(!playing);
  });
  $('#ctl-prev').addEventListener('click', () => {
    if (vid) { vid.currentTime = Math.max(0, vid.currentTime - 10); return; }
    ytCmd('seekTo', [0, true]); fakeProg = 0;
  });
  $('#ctl-next').addEventListener('click', () => {
    if (vid) { vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 10); return; }
    ytCmd('seekTo', [60, true]);
  });
  $('#ctl-like').addEventListener('click', (e) => { e.currentTarget.classList.toggle('liked'); e.currentTarget.textContent = e.currentTarget.classList.contains('liked') ? '♥' : '♡'; });

  /* ---------- letter ---------- */
  let letterDone = false;
  function revealLetter() {
    const body = $('#letter-body');
    if (letterDone) return;
    letterDone = true;
    body.innerHTML = C.letter.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    body.querySelectorAll('p').forEach((p, i) => p.style.setProperty('--d', `${0.3 + i * 0.6}s`));
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // dev helper: open a screen directly with #s-letter etc.
  const fromHash = () => { const id = location.hash.slice(1); if (id && document.getElementById(id)?.classList.contains('screen')) go(id); };
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
