/* ==========================================================================
   HAPPY NEW YEAR 2027 • NOUR (NONO) — Art Deco Gala Engine
   Cross-fading Poster Medallion, Real Canvas Gold-Foil Scratch Cards,
   Physics 2027 Surprise Wheel, Fairy-Light 45-Polaroid Wall & Spinning Cassette
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.GALA_DATA;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  // ========================================================================
  // GOLD SPARKLE & FIREWORKS CANVAS
  // ========================================================================
  const GalaFX = (() => {
    const canvas = document.getElementById('gala-canvas');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let sparks = [];
    let active = false;
    const COLORS = ['#fcf0cf', '#e8c77b', '#ffba66', '#ffffff', '#c9973e'];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function burst(cx = w * (0.18 + Math.random() * 0.64), cy = h * (0.16 + Math.random() * 0.4), count = 56) {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const s = 2.2 + Math.random() * 5.8;
        sparks.push({
          x: cx, y: cy,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1,
          size: Math.random() * 3 + 1.2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 1, decay: 0.013 + Math.random() * 0.012
        });
      }
      if (!active) { active = true; requestAnimationFrame(tick); }
    }

    function salute(waves = 5) {
      for (let i = 0; i < waves; i++) setTimeout(() => burst(), i * 250);
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (sparks.length) requestAnimationFrame(tick);
      else active = false;
    }

    resize();
    window.addEventListener('resize', resize);
    return { burst, salute };
  })();

  // ========================================================================
  // SCENE 1: CROSS-FADING CINEMA MEDALLION & LIVE 2027 TICKER
  // ========================================================================
  const heroReelImg = document.getElementById('hero-reel-img');
  let reelIdx = 0;

  setInterval(() => {
    reelIdx = (reelIdx + 1) % DATA.heroReel.length;
    const item = DATA.heroReel[reelIdx];
    heroReelImg.style.opacity = '0.2';
    setTimeout(() => {
      heroReelImg.src = item.src;
      heroReelImg.style.objectPosition = item.pos;
      heroReelImg.style.opacity = '1';
    }, 320);
  }, 3600);

  document.getElementById('cinema-medallion').addEventListener('click', () => {
    const src = DATA.heroReel[reelIdx].src;
    const idx = DATA.allPhotos.findIndex((p) => p.src === src);
    openLightbox(DATA.allPhotos, idx >= 0 ? idx : 0, false);
  });

  function updateTicker() {
    const now = new Date();
    const target = new Date(2027, 0, 1, 0, 0, 0);
    const label = document.getElementById('ticker-label');
    const clock = document.getElementById('ticker-clock');

    if (now >= target) {
      label.textContent = '🎆 أهلاً 2027! Happy New Year يا نور — كل سنة وإنتِ معايا العمر كله 🤍';
      clock.hidden = true;
      return;
    }

    clock.hidden = false;
    const diff = target - now;
    document.getElementById('t-days').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('t-hours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    document.getElementById('t-mins').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    document.getElementById('t-secs').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }
  updateTicker();
  setInterval(updateTicker, 1000);

  // ========================================================================
  // CASSETTE TAPE AUDIO ENGINE (SYNCED WITH DOCK & HERO CTA)
  // ========================================================================
  const audio = document.getElementById('cassette-audio');
  const cassetteDeck = document.getElementById('cassette-deck');
  const casPlayBtn = document.getElementById('cas-play-btn');
  const casSeek = document.getElementById('cas-seek');
  const casCur = document.getElementById('cas-cur');
  const casDur = document.getElementById('cas-dur');
  const dockMusicBtn = document.getElementById('dock-music-btn');
  const dockMusicIco = document.getElementById('dock-music-ico');
  let volFade = null;

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  }

  function syncAudioUI() {
    const playing = !audio.paused;
    cassetteDeck.classList.toggle('playing', playing);
    dockMusicBtn.classList.toggle('playing', playing);
    casPlayBtn.textContent = playing ? '⏸ إيقاف الكاسيت مؤقتًا' : '▶ تشغيل الكاسيت';
    dockMusicIco.textContent = playing ? '⏸' : '▶';
  }

  function playSongSmooth() {
    clearInterval(volFade);
    audio.volume = 0.08;
    const p = audio.play();
    if (p && p.then) {
      p.then(() => {
        syncAudioUI();
        let v = 0.08;
        volFade = setInterval(() => {
          v = Math.min(0.92, v + 0.06);
          audio.volume = v;
          if (v >= 0.92) clearInterval(volFade);
        }, 70);
      }).catch(syncAudioUI);
    }
  }

  function toggleSong() {
    if (audio.paused) {
      playSongSmooth();
      showToast('📼 شغّال: يا روحي — أحمد بتشان 🎵');
    } else {
      clearInterval(volFade);
      audio.pause();
      syncAudioUI();
    }
  }

  audio.addEventListener('loadedmetadata', () => { casDur.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    casCur.textContent = fmt(audio.currentTime);
    if (audio.duration > 0) casSeek.value = String((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener('play', syncAudioUI);
  audio.addEventListener('pause', syncAudioUI);
  casSeek.addEventListener('input', () => {
    if (audio.duration > 0) audio.currentTime = (Number(casSeek.value) / 100) * audio.duration;
  });

  casPlayBtn.addEventListener('click', toggleSong);
  dockMusicBtn.addEventListener('click', toggleSong);
  document.getElementById('dock-fw-btn').addEventListener('click', () => GalaFX.salute(6));
  document.getElementById('start-gala-btn').addEventListener('click', () => {
    if (audio.paused) playSongSmooth();
    GalaFX.salute(7);
    showToast('🎆 Happy New Year 2027 يا نور عيني! كل سنة وإنتِ معايا العمر كله 🤍');
  });

  // ========================================================================
  // SCENE 2: REAL CANVAS GOLD-FOIL SCRATCH-OFF CARDS
  // ========================================================================
  const scratchGrid = document.getElementById('scratch-grid');
  const scratchCanvases = [];

  DATA.scratchCards.forEach((sc) => {
    const card = document.createElement('div');
    card.className = 'scratch-card';

    const linkHtml = sc.linkUrl
      ? `<a class="btn-foil btn-sm" href="${sc.linkUrl}" target="_blank" rel="noopener noreferrer">${sc.linkLabel}</a>`
      : '';

    card.innerHTML = `
      <div class="scratch-under">
        <img src="${sc.photo}" alt="${sc.revealTitle}" loading="lazy" />
        <h3>${sc.revealTitle}</h3>
        <p>${sc.revealText}</p>
        ${linkHtml}
      </div>
      <canvas class="scratch-canvas" aria-label="${sc.coverTitle}"></canvas>
    `;

    scratchGrid.appendChild(card);

    const canvas = card.querySelector('.scratch-canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let scratching = false;
    let revealed = false;
    let strokeCount = 0;

    function paintFoil() {
      const rect = card.getBoundingClientRect();
      const cw = Math.max(260, Math.floor(rect.width || 320));
      const ch = Math.max(380, Math.floor(rect.height || 410));
      canvas.width = cw;
      canvas.height = ch;

      ctx.globalCompositeOperation = 'source-over';
      const grad = ctx.createLinearGradient(0, 0, cw, ch);
      grad.addColorStop(0, '#c39747');
      grad.addColorStop(0.32, '#f9e5b4');
      grad.addColorStop(0.55, '#d1a453');
      grad.addColorStop(0.8, '#fae7ba');
      grad.addColorStop(1, '#9d742c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      // Subtle Art Deco frame on foil
      ctx.strokeStyle = 'rgba(20, 14, 6, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, cw - 28, ch - 28);

      // Shimmer speckles
      for (let i = 0; i < 65; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.38)' : 'rgba(110,76,20,0.2)';
        ctx.fillRect((i * 47) % cw, (i * 83) % ch, 3, 3);
      }

      ctx.fillStyle = '#1b1307';
      ctx.textAlign = 'center';
      ctx.font = 'bold 24px Cairo, sans-serif';
      ctx.fillText(sc.coverTitle, cw / 2, ch / 2 - 14);
      ctx.font = '600 16px Cairo, sans-serif';
      ctx.fillStyle = '#3b2a10';
      ctx.fillText(sc.coverHint, cw / 2, ch / 2 + 22);
      ctx.font = '600 13px Cairo, sans-serif';
      ctx.fillText('← امسحي الدهبي هنا →', cw / 2, ch - 44);
    }

    function finishReveal() {
      if (revealed) return;
      revealed = true;
      canvas.classList.add('done');
      const r = card.getBoundingClientRect();
      GalaFX.burst(r.left + r.width / 2, r.top + r.height / 2, 34);
    }

    function scratchAt(e) {
      if (revealed) return;
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * canvas.width;
      const y = ((e.clientY - r.top) / r.height) * canvas.height;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();

      strokeCount++;
      if (strokeCount % 12 === 0) {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        const total = imgData.length / 16;
        for (let i = 3; i < imgData.length; i += 16) {
          if (imgData[i] < 40) cleared++;
        }
        if (cleared / total > 0.36) finishReveal();
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    canvas.addEventListener('pointermove', (e) => { if (scratching) scratchAt(e); });
    canvas.addEventListener('pointerup', () => { scratching = false; });
    canvas.addEventListener('pointercancel', () => { scratching = false; });

    requestAnimationFrame(paintFoil);
    scratchCanvases.push({ finishReveal });
  });

  document.getElementById('reveal-all-scratch').addEventListener('click', () => {
    scratchCanvases.forEach((s, i) => setTimeout(() => s.finishReveal(), i * 220));
    showToast('✨ اتكشفت كل أسرار 2027 لـ نور!');
  });

  // ========================================================================
  // SCENE 3: INTERACTIVE CANVAS SPINNING WHEEL OF 2027
  // ========================================================================
  const wheelCanvas = document.getElementById('wheel-canvas');
  const wCtx = wheelCanvas.getContext('2d');
  const slices = DATA.wheelSlices;
  const sliceArc = (Math.PI * 2) / slices.length;
  let wheelAngle = 0;
  let spinning = false;

  function drawWheel(angle) {
    const size = wheelCanvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 12;

    wCtx.clearRect(0, 0, size, size);

    // Outer gold rim
    wCtx.beginPath();
    wCtx.arc(cx, cy, r + 9, 0, Math.PI * 2);
    wCtx.fillStyle = '#c99c4a';
    wCtx.fill();

    slices.forEach((sl, i) => {
      const start = angle + i * sliceArc;
      const end = start + sliceArc;

      wCtx.beginPath();
      wCtx.moveTo(cx, cy);
      wCtx.arc(cx, cy, r, start, end);
      wCtx.closePath();
      wCtx.fillStyle = sl.color;
      wCtx.fill();
      wCtx.strokeStyle = 'rgba(232, 199, 123, 0.55)';
      wCtx.lineWidth = 1.6;
      wCtx.stroke();

      // Label along slice
      wCtx.save();
      wCtx.translate(cx, cy);
      wCtx.rotate(start + sliceArc / 2);
      wCtx.fillStyle = '#fcf0cf';
      wCtx.font = 'bold 14px Cairo, sans-serif';
      wCtx.textAlign = 'right';
      wCtx.textBaseline = 'middle';
      wCtx.fillText(sl.short, r - 18, 0);
      wCtx.restore();
    });

    // Rim glowing studs
    for (let i = 0; i < 16; i++) {
      const a = angle + (Math.PI * 2 * i) / 16;
      wCtx.beginPath();
      wCtx.arc(cx + Math.cos(a) * (r + 4.5), cy + Math.sin(a) * (r + 4.5), 2.8, 0, Math.PI * 2);
      wCtx.fillStyle = i % 2 ? '#fff8df' : '#6c4d19';
      wCtx.fill();
    }
  }

  function spinWheel() {
    if (spinning) return;
    spinning = true;
    document.getElementById('spin-btn').disabled = true;

    const startAngle = wheelAngle;
    const extraSpins = Math.PI * 2 * (5 + Math.floor(Math.random() * 3));
    const randomOffset = Math.random() * Math.PI * 2;
    const targetAngle = startAngle + extraSpins + randomOffset;
    const duration = 3800;
    const t0 = performance.now();

    function frame(now) {
      const elapsed = Math.min(1, (now - t0) / duration);
      // Smooth cubic ease-out
      const ease = 1 - Math.pow(1 - elapsed, 3);
      wheelAngle = startAngle + (targetAngle - startAngle) * ease;
      drawWheel(wheelAngle);

      if (elapsed < 1) {
        requestAnimationFrame(frame);
      } else {
        spinning = false;
        document.getElementById('spin-btn').disabled = false;
        // Pointer sits at top (-PI/2)
        const normalized = ((Math.PI * 1.5 - (wheelAngle % (Math.PI * 2))) + Math.PI * 2) % (Math.PI * 2);
        const winIdx = Math.floor(normalized / sliceArc) % slices.length;
        showWheelWinner(slices[winIdx]);
      }
    }
    requestAnimationFrame(frame);
  }

  function showWheelWinner(item) {
    document.getElementById('wr-idle').hidden = true;
    const won = document.getElementById('wr-won');
    won.hidden = false;
    document.getElementById('wr-img').src = item.photo;
    document.getElementById('wr-img').alt = item.title;
    document.getElementById('wr-title').textContent = item.title;
    document.getElementById('wr-note').textContent = item.note;
    GalaFX.salute(4);
  }

  drawWheel(0);
  document.getElementById('spin-btn').addEventListener('click', spinWheel);
  document.getElementById('spin-btn-alt').addEventListener('click', spinWheel);
  document.getElementById('spin-again-btn').addEventListener('click', spinWheel);

  // ========================================================================
  // SCENE 4: FAIRY-LIGHTS HANGING POLAROID WALL (ALL 45 PHOTOS)
  // ========================================================================
  const wallEl = document.getElementById('polaroid-wall');
  const TILTS = [-2.6, 2.2, -1.5, 2.8, -2.1, 1.7, -2.9, 2.0];
  let activeCat = 'all';
  let filtered = DATA.allPhotos;

  function renderWall() {
    filtered = activeCat === 'all' ? DATA.allPhotos : DATA.allPhotos.filter((p) => p.cat === activeCat);
    wallEl.innerHTML = '';
    filtered.forEach((p, idx) => {
      const fig = document.createElement('figure');
      fig.className = 'hanging-polaroid';
      fig.style.setProperty('--tilt', `${TILTS[idx % TILTS.length]}deg`);
      fig.innerHTML = `
        <img src="${p.src}" alt="${p.caption}" loading="lazy" style="object-position: ${p.pos};" />
        <figcaption>${p.caption}</figcaption>
      `;
      fig.addEventListener('click', () => openLightbox(filtered, idx, false));
      wallEl.appendChild(fig);
    });
  }

  document.getElementById('wall-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.wf-btn');
    if (!btn) return;
    document.querySelectorAll('.wf-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    renderWall();
  });

  renderWall();

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbCounter = document.getElementById('lb-counter');
  const lbAutoBtn = document.getElementById('lb-auto');
  let lbList = DATA.allPhotos;
  let lbIdx = 0;
  let lbTimer = null;
  let touchX = 0;

  function renderLB() {
    const p = lbList[lbIdx];
    lbImg.src = p.src;
    lbImg.alt = p.caption;
    lbCap.textContent = p.caption;
    lbCounter.textContent = `${lbIdx + 1} / ${lbList.length}`;
  }

  function openLightbox(list, idx, auto) {
    lbList = list;
    lbIdx = idx;
    renderLB();
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    if (auto) startAuto();
  }

  function closeLightbox() {
    stopAuto();
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function nextLB() { lbIdx = (lbIdx + 1) % lbList.length; renderLB(); }
  function prevLB() { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; renderLB(); }

  function startAuto() {
    stopAuto();
    lbAutoBtn.textContent = '⏸ إيقاف';
    lbAutoBtn.classList.add('active');
    lbTimer = setInterval(nextLB, 3000);
  }

  function stopAuto() {
    clearInterval(lbTimer);
    lbTimer = null;
    lbAutoBtn.textContent = '▶ عرض تلقائي';
    lbAutoBtn.classList.remove('active');
  }

  document.getElementById('wall-cinema-btn').addEventListener('click', () => {
    openLightbox(DATA.allPhotos, 0, true);
    showToast('🎬 عرض سينمائي لكل الـ 45 صورة ✨');
  });
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-dim').addEventListener('click', closeLightbox);
  document.getElementById('lb-next').addEventListener('click', nextLB);
  document.getElementById('lb-prev').addEventListener('click', prevLB);
  lbAutoBtn.addEventListener('click', () => (lbTimer ? stopAuto() : startAuto()));

  const lbStage = document.getElementById('lb-stage');
  lbStage.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  lbStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchX;
    if (Math.abs(dx) > 45) (dx > 0 ? prevLB() : nextLB());
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') nextLB();
    else if (e.key === 'ArrowRight') prevLB();
  });

  // ========================================================================
  // SCENE 5: WHATSAPP NEW YEAR REPLY
  // ========================================================================
  const waInput = document.getElementById('wa-input');
  document.getElementById('wa-presets').addEventListener('click', (e) => {
    const chip = e.target.closest('.wa-chip');
    if (!chip) return;
    document.querySelectorAll('.wa-chip').forEach((c) => c.classList.remove('selected'));
    chip.classList.add('selected');
    waInput.value = chip.textContent.trim();
    waInput.focus();
  });

  document.getElementById('wa-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = waInput.value.trim();
    if (!msg) { showToast('اختاري رسالة أو اكتبيلي كلمة الأول ✨'); waInput.focus(); return; }
    const text = `🎆 رسالة نور في بداية 2027 ✨\n\n"${msg}"\n\n🤍 Happy New Year 2027 — كل سنة وإحنا سوا`;
    const url = `https://wa.me/${DATA.whatsappNumber}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url;
    GalaFX.salute(4);
    showToast('اضغطي إرسال في الواتساب عشان توصلني فورًا 💚');
  });
})();
