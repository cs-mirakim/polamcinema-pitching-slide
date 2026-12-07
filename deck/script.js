(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counterEl = document.getElementById('slideCounter');
  const progressFill = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const timerBtn = document.getElementById('timerBtn');
  const demoVideo = document.getElementById('demoVideo');
  const playOverlay = document.getElementById('playOverlay');

  let current = 0;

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
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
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

  // Temporary Background Demo Switcher (Clean / Opt A / Opt B / Opt C)
  const bgDemoBtns = Array.from(document.querySelectorAll('.bg-demo-btn'));
  function setBgMode(mode) {
    document.body.setAttribute('data-bg', mode);
    bgDemoBtns.forEach((b) => b.classList.toggle('active', b.dataset.bg === mode));
    try { localStorage.setItem('polam_bg_demo', mode); } catch {}
  }
  bgDemoBtns.forEach((btn) => {
    btn.addEventListener('click', () => setBgMode(btn.dataset.bg));
  });
  try {
    const savedBg = localStorage.getItem('polam_bg_demo');
    if (savedBg && ['clean', 'opt-a', 'opt-b', 'opt-c'].includes(savedBg)) {
      setBgMode(savedBg);
    }
  } catch {}

  // Initial slide from URL hash
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialIndex = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
  goTo(initialIndex);
})();
