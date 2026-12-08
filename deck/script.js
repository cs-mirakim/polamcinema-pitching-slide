(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counterEl = document.getElementById('slideCounter');
  const progressFill = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const timerBtn = document.getElementById('timerBtn');
  const scriptBtn = document.getElementById('scriptBtn');
  const exportPdfBtn = document.getElementById('exportPdfBtn');
  const scriptDrawer = document.getElementById('scriptDrawer');
  const scriptMeta = document.getElementById('scriptMeta');
  const scriptHeading = document.getElementById('scriptHeading');
  const scriptBody = document.getElementById('scriptBody');
  const scriptModeBtn = document.getElementById('scriptModeBtn');
  const scriptCloseBtn = document.getElementById('scriptCloseBtn');
  const demoVideo = document.getElementById('demoVideo');
  const playOverlay = document.getElementById('playOverlay');

  let current = 0;
  let scriptShowAll = false;

  // General, kid-simple English speaker script (~4m 30s total incl. 50s video)
  const slideScripts = [
    {
      title: 'Introduction',
      time: '~25s',
      speech:
        'Hello everyone! We are here to pitch <strong>Polam Cinema</strong> — a smarter way to book movie tickets. Think of it like <strong>Agoda, but for cinema tickets</strong>. We do not build a new cinema; we make booking at existing cinemas much better. That is why this is an <strong>Incremental NPD</strong> — we improve how people already buy tickets so you can book with confidence before you pay.',
      points: [
        'Introduce Polam Cinema as a third-party booking platform (like Agoda for movies).',
        'Explain Incremental NPD simply: improving existing cinema booking, not building a new hall.',
        'Briefly introduce the 5 group members on screen.'
      ]
    },
    {
      title: 'Problem Statement',
      time: '~40s',
      speech:
        'Right now, booking a movie seat feels like a guessing game. Existing apps only show flat little squares — you pay first and hope your seat is good. We asked <strong>113 moviegoers</strong>, and <strong>72.6%</strong> said they have regretted their seat after paying. Almost half worry the seat is too close or the angle is bad, and <strong>1 in 4</strong> do not know if the hall is packed or quiet. Plus, apps hide 15 to 20 minutes of ads.',
      points: [
        '72.6% regretted their seat after paying (n = 113 survey).',
        '47.8% worry about bad angle or having no screen preview.',
        '26.5% do not know if the hall is crowded or quiet, plus hidden pre-show ads.'
      ]
    },
    {
      title: 'The Solution',
      time: '~40s',
      speech:
        'So how does Polam Cinema fix this? We give you <strong>three things before you pay</strong>. First, <strong>Ads &amp; Trailers Time</strong> plus a <strong>Live Crowd Meter</strong>, so you know when the movie actually starts and if the hall is quiet or filling up. Second, a <strong>Smart Seat Map</strong> showing standard seats, gold recliners, and exact screen distance. Third, an <strong>Interactive 3D Seat View</strong> — you literally see the screen from your seat before buying.',
      points: [
        'Tip: You can click any of the 3 images on this slide to enlarge it if needed.',
        'Emphasize: Users book on Polam, then watch at a partner cinema.'
      ]
    },
    {
      title: 'Prototype Showcase (Video)',
      time: '~1m 05s',
      speech:
        '<strong>Before pressing Play (~10s):</strong> "Instead of just talking about it, let\'s watch our 50-second demo showing the real Polam Cinema prototype in action."<br><br><em>[Press Play — 50s video with voiceover &amp; subtitles]</em><br><br><strong>After video (~5s):</strong> "Just like that — you check the crowd, see the 3D view, and book with zero guesswork. All data shown is simulated for demo and ready to connect to partner cinemas via API."',
      points: [
        'Let the 50-second video do the talking (no need to talk over it).',
        'Mention the simulated data / partner API note right after it ends.'
      ]
    },
    {
      title: 'Value Proposition',
      time: '~40s',
      speech:
        'Here is why Polam stands out from apps like GSC or TGV. Regular apps only show empty or taken squares. Polam shows exact ad duration, live crowd level, seat distance, and a 3D seat view. Our survey of <strong>113 moviegoers</strong> proves people want this: <strong>99.1%</strong> love the Smart Seat Map, <strong>91.2%</strong> say 3D Seat View helps avoid bad seats, <strong>88.5%</strong> value the Crowd Meter, and <strong>94.7%</strong> want to use Polam Cinema.',
      points: [
        'Contrast "guess and hope" on existing apps vs. "verify before paying" on Polam.',
        'Highlight the 94.7% purchase intent from our 113 respondents.'
      ]
    },
    {
      title: 'Target Market & Business Model',
      time: '~40s',
      speech:
        'Who is this for? First, <strong>students and young adults aged 18 to 26</strong> — over half watch movies at least twice a month and book via apps. Second, <strong>groups of friends</strong> who find it hard to pick seats together. And why will partner cinemas join us? It gives them a free extra sales channel that fills quiet sessions — with <strong>zero software fee</strong>. Polam simply earns a small <strong>commission per ticket sold</strong>.',
      points: [
        'Target users: 18–26 young adults, group moviegoers, and comfort-focused viewers.',
        'Win-win business model: pay-per-ticket commission, zero monthly fee for cinemas.'
      ]
    },
    {
      title: 'Closing & Q&A',
      time: '~20s',
      speech:
        'To wrap up: <strong>See the crowd. See the view. Then pay.</strong> Backed by <strong>94.7%</strong> of surveyed moviegoers ready to use Polam Cinema, we make movie nights stress-free for audiences and profitable for partner cinemas. Thank you! We are happy to answer any questions.',
      points: [
        'Deliver the tagline clearly: "See the crowd. See the view. Then pay."',
        'Smile, pause, and open the floor for Q&A.'
      ]
    }
  ];

  function renderScriptDrawer() {
    if (!scriptBody || !scriptMeta || !scriptHeading) return;
    const item = slideScripts[current] || slideScripts[0];
    const num = String(current + 1).padStart(2, '0');
    const total = String(slides.length).padStart(2, '0');

    if (scriptShowAll) {
      scriptMeta.textContent = `FULL PITCH SCRIPT · ALL 07 SLIDES (~4m 30s)`;
      scriptHeading.textContent = 'Complete Slide-by-Slide Guide';
      if (scriptModeBtn) scriptModeBtn.textContent = 'This Slide';
      scriptBody.innerHTML = slideScripts
        .map((s, idx) => {
          const sNum = String(idx + 1).padStart(2, '0');
          const currentClass = idx === current ? ' is-current' : '';
          return `
            <div class="script-card${currentClass}">
              <div class="script-card-top">
                <span class="script-slide-tag">SLIDE ${sNum} · ${s.title.toUpperCase()}</span>
                <span class="script-time-tag">${s.time}</span>
              </div>
              <p class="script-speech">${s.speech}</p>
            </div>`;
        })
        .join('');
    } else {
      scriptMeta.textContent = `SPEAKER SCRIPT · SLIDE ${num} / ${total} (${item.time})`;
      scriptHeading.textContent = item.title;
      if (scriptModeBtn) scriptModeBtn.textContent = 'All Slides';
      scriptBody.innerHTML = `
        <div class="script-card">
          <p class="script-speech">${item.speech}</p>
          <ul class="script-points">
            ${item.points.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        </div>`;
    }
  }

  function setScriptOpen(open) {
    if (!scriptDrawer || !scriptBtn) return;
    scriptDrawer.hidden = !open;
    scriptBtn.classList.toggle('active', open);
    scriptBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) renderScriptDrawer();
  }

  // Build accessible slide indicator buttons
  const dots = slides.map((_, idx) => {
    const btn = document.createElement('button');
    btn.className = 'dot-btn';
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-label', `Go to slide ${idx + 1} of ${slides.length}`);
    btn.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(btn);
    return btn;
  });

  function goTo(index) {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    if (clamped !== current && demoVideo && !demoVideo.paused) {
      demoVideo.pause();
    }
    current = clamped;

    slides.forEach((s, i) => {
      const isCurrent = i === current;
      s.classList.toggle('active', isCurrent);
      s.setAttribute('aria-hidden', isCurrent ? 'false' : 'true');
      if (isCurrent) s.scrollTop = 0;
    });

    dots.forEach((d, i) => {
      const isCurrent = i === current;
      d.classList.toggle('active', isCurrent);
      d.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;

    const num = String(current + 1).padStart(2, '0');
    const total = String(slides.length).padStart(2, '0');
    counterEl.innerHTML = `${num} <span>/ ${total}</span>`;
    progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#slide-${current + 1}`);
    }

    if (scriptDrawer && !scriptDrawer.hidden) {
      renderScriptDrawer();
    }
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Accessible Lightbox for Slide 3 Interface Plates
  const lightbox = document.getElementById('plateLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbFig = document.getElementById('lightboxFig');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const plateTriggers = Array.from(document.querySelectorAll('.plate-trigger'));
  let activePlateIndex = -1;
  let lastTrigger = null;

  function renderLightbox(idx) {
    const safeIdx = (idx + plateTriggers.length) % plateTriggers.length;
    activePlateIndex = safeIdx;
    const btn = plateTriggers[safeIdx];
    lbImg.src = btn.dataset.src || '';
    lbImg.alt = btn.dataset.title || '';
    lbFig.textContent = btn.dataset.fig || '';
    lbTitle.textContent = btn.dataset.title || '';
    lbDesc.textContent = btn.dataset.desc || '';
  }

  function openLightbox(idx, triggerEl) {
    if (!lightbox || !plateTriggers.length) return;
    lastTrigger = triggerEl || plateTriggers[idx];
    renderLightbox(idx);
    lightbox.hidden = false;
    lbClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    activePlateIndex = -1;
    lastTrigger?.focus();
  }

  plateTriggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openLightbox(idx, btn));
  });
  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => renderLightbox(activePlateIndex - 1));
  lbNext?.addEventListener('click', () => renderLightbox(activePlateIndex + 1));
  lightbox?.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderLightbox(activePlateIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderLightbox(activePlateIndex - 1);
      }
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(slides.length - 1);
    } else if (e.key === ' ' && current !== 3) {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      setScriptOpen(scriptDrawer ? scriptDrawer.hidden : false);
    } else if (e.key === 'Escape' && scriptDrawer && !scriptDrawer.hidden) {
      e.preventDefault();
      setScriptOpen(false);
    }
  });

  // Touch swipe support for phones and tablets
  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    }
  }, { passive: true });

  // Fullscreen toggle
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }
  fullscreenBtn.addEventListener('click', toggleFullscreen);

  // Speaker script drawer controls
  scriptBtn?.addEventListener('click', () => {
    setScriptOpen(scriptDrawer ? scriptDrawer.hidden : false);
  });
  scriptCloseBtn?.addEventListener('click', () => setScriptOpen(false));
  scriptModeBtn?.addEventListener('click', () => {
    scriptShowAll = !scriptShowAll;
    renderScriptDrawer();
  });

  // Seamless 16:9 Export PDF (ensures all lazy images are loaded before print)
  async function exportDeckToPdf() {
    if (scriptDrawer && !scriptDrawer.hidden) setScriptOpen(false);
    if (lightbox && !lightbox.hidden) closeLightbox();
    if (demoVideo && !demoVideo.paused) demoVideo.pause();

    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        if (img.complete && img.naturalWidth > 0) {
          return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
        }
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 2000);
        });
      })
    );
    window.print();
  }
  exportPdfBtn?.addEventListener('click', exportDeckToPdf);

  // Built-in 5:00 pitch countdown timer (click start/pause, double-click reset)
  let timerId = null;
  let secondsLeft = 300;
  function renderTimer() {
    const m = Math.floor(secondsLeft / 60);
    const s = String(secondsLeft % 60).padStart(2, '0');
    timerBtn.textContent = `Timer ${m}:${s}`;
  }
  timerBtn.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      timerBtn.classList.remove('active');
    } else {
      if (secondsLeft <= 0) secondsLeft = 300;
      timerBtn.classList.add('active');
      timerId = setInterval(() => {
        secondsLeft = Math.max(0, secondsLeft - 1);
        renderTimer();
        if (secondsLeft === 0) {
          clearInterval(timerId);
          timerId = null;
        }
      }, 1000);
    }
  });
  timerBtn.addEventListener('dblclick', () => {
    clearInterval(timerId);
    timerId = null;
    secondsLeft = 300;
    timerBtn.classList.remove('active');
    renderTimer();
  });

  // Slide 4 video play overlay
  if (demoVideo && playOverlay) {
    playOverlay.addEventListener('click', () => {
      demoVideo.play().catch(() => {});
    });
    demoVideo.addEventListener('play', () => playOverlay.classList.add('hidden'));
    demoVideo.addEventListener('pause', () => {
      if (demoVideo.currentTime < demoVideo.duration - 0.5) {
        playOverlay.classList.remove('hidden');
      }
    });
    demoVideo.addEventListener('ended', () => playOverlay.classList.remove('hidden'));
  }

  // Initial slide from URL hash
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialIndex = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
  goTo(initialIndex);
})();
