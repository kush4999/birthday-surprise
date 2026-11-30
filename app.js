(() => {
  const C = window.SITE_CONFIG;
  const A = window.ART;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  document.title = C.pageTitle;

  /* ---------- fill content from config ---------- */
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

  $('#photos-heading').textContent = C.photos.heading;
  $('#main-photo').src = C.photos.mainPhoto;
  $('#message-inner').innerHTML = C.photos.message.map((l) => `<p>${esc(l)}</p>`).join('');

  const collage = $('#collage');
  C.photos.collage.forEach((src, i) => {
    const fig = document.createElement('figure');
    fig.className = 'polaroid';
    fig.style.setProperty('--r', `${((i * 37) % 9) - 4}deg`);
    fig.style.setProperty('--d', `${i * 90}ms`);
    fig.innerHTML = `<img src="${src}" alt="" />`;
    collage.appendChild(fig);
  });
  if (C.photos.collageSticker) {
    const s = document.createElement('span');
    s.className = 'cute-sticker';
    s.textContent = C.photos.collageSticker;
    collage.appendChild(s);
  }

  $('#track-label').textContent = C.music.label;

  $('#lt1').textContent = C.letter.titleTop;
  $('#lt2').textContent = C.letter.titleBottom;
  $('#letter-photo').src = C.letter.photo;
  $('#letter-sticker').textContent = C.letter.sticker;
  $('#letter-face').textContent = C.letter.stickerFace;
  $('#signoff').textContent = C.letter.signOff;

  /* ---------- bears ---------- */
  const askBears = $('#ask-bears');
  const setAskBears = (mode) => {
    askBears.innerHTML = mode === 'no'
      ? `<div class="bear stacked">${A.bear('blue', 'angry')}<div class="under">${A.bear('brown', 'closed')}</div></div>`
      : `<div class="bear bob">${A.bear('blue', 'happy', { box: true })}</div><div class="bear bob d2">${A.bear('brown', 'happy', { wave: true })}</div>`;
  };
  setAskBears('yes');

  $('#bday-bears-left').innerHTML = `<div class="bear">${A.bear('brown', 'closed', { hat: true })}</div><div class="cake">${A.cake}</div><div class="bear">${A.bear('blue', 'happy', { hat: true })}</div>`;
  $('#bday-bears-right').innerHTML = `<div class="bear bob">${A.bear('brown', 'happy', { hat: true, wave: true })}</div><div class="bear bob d2">${A.bear('blue', 'closed', { hat: true })}</div>`;
  $('#collage-bears-left').innerHTML = `<div class="bear">${A.bear('blue', 'closed')}</div><div class="bear">${A.bear('brown', 'happy')}</div>`;
  $('#collage-bears-right').innerHTML = `<div class="bear bob">${A.bear('brown', 'happy', { wave: true })}</div><div class="bear bob d2">${A.bear('blue', 'happy')}</div>`;
  $('#player-bear').innerHTML = `<div class="bear">${A.bear('blue', 'closed')}</div>`;
  $('#letter-bear').innerHTML = A.bear('brown', 'happy', { wave: true });

  /* ---------- scattered stars ---------- */
  $$('.stars').forEach((layer) => {
    const n = window.innerWidth < 700 ? 12 : 20;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.textContent = '★';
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
    if (id === 's-photos') startAutoScroll();
    if (id === 's-collage') $$('.polaroid').forEach((f) => { f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; });
    if (id === 's-music') startSong();
    if (id === 's-letter') revealLetter();
  }
  function onLeave(id) {
    if (id === 's-photos') stopAutoScroll();
    if (id === 's-music') stopSong();
  }

  $$('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));

  /* ---------- ask screen ---------- */
  const askText = $('#ask-text');
  type(askText, `${C.ask.line1}\n${C.ask.line2}`, 40);

  $('#btn-yes').addEventListener('click', () => go('s-bday'));
  $('#btn-no').addEventListener('click', () => {
    $('#ask-buttons').classList.add('hidden');
    $('#retry-buttons').classList.remove('hidden');
    askText.classList.add('red');
    setAskBears('no');
    type(askText, C.ask.noReply, 70);
  });
  $('#btn-retry').addEventListener('click', () => {
    $('#retry-buttons').classList.add('hidden');
    $('#ask-buttons').classList.remove('hidden');
    askText.classList.remove('red');
    setAskBears('yes');
    type(askText, `${C.ask.line1}\n${C.ask.line2}`, 40);
  });

  $('#btn-clickme').addEventListener('click', () => go('s-menu'));

  /* ---------- confetti ---------- */
  function burstConfetti() {
    const box = $('#confetti');
    box.innerHTML = '';
    const colors = ['#f48fb1', '#9fd8f0', '#ffd23f', '#c8baf5', '#ffffff'];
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

  /* ---------- auto scrolling message ---------- */
  let scrollRaf, scrollPaused = false, scrollStartT;
  const msgBox = $('#message-box');
  ['pointerdown', 'wheel', 'touchstart'].forEach((ev) =>
    msgBox.addEventListener(ev, () => { scrollPaused = true; }, { passive: true }));
  function startAutoScroll() {
    msgBox.scrollTop = 0;
    scrollPaused = false;
    scrollStartT = performance.now();
    let pos = 0;
    const step = (t) => {
      if (!scrollPaused && t - scrollStartT > 1500) {
        pos += 0.35;
        msgBox.scrollTop = pos;
        if (pos >= msgBox.scrollHeight - msgBox.clientHeight) scrollPaused = true;
      }
      scrollRaf = requestAnimationFrame(step);
    };
    scrollRaf = requestAnimationFrame(step);
  }
  function stopAutoScroll() { cancelAnimationFrame(scrollRaf); }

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
