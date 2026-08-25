document.addEventListener('DOMContentLoaded', () => {

  /* ================= CONFIG ================= */
  // Adjust this if you want to move the "back in" date.
  const COUNTDOWN_TARGET = new Date('2026-11-17T00:00:00');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ================= AMBIENT: cursor glow + scroll progress ================= */
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && canHover && !reducedMotion){
    window.addEventListener('mousemove', (e) => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
      cursorGlow.classList.add('active');
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
  }

  const progressBar = document.getElementById('progressBar');
  if (progressBar){
    const updateProgress = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const pct = scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0;
      progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ================= LOCK SCREEN ================= */
  const lock = document.getElementById('lock');
  const openBtn = document.getElementById('openBtn');
  const site = document.getElementById('site');
  const player = document.getElementById('player');
  const audios = [
    document.getElementById('audio0'),
    document.getElementById('audio1'),
    document.getElementById('audio2'),
  ];
  let currentTrack = 0;
  let isPlaying = false;

  document.body.style.overflow = 'hidden';

  openBtn.addEventListener('click', () => {
    lock.classList.add('hidden');
    site.hidden = false;
    document.body.style.overflow = '';

    // start song 1 on this user gesture (browsers require it)
    audios[currentTrack].play().then(() => {
      isPlaying = true;
      player.classList.add('playing');
    }).catch(() => {
      // playback blocked; user can hit play manually
    });

    startCountdown();
    initScrollReveals();
    initReels();
    initFinale();
    initReveals();
    initParallax();
    initReelTilt();
  }, { once: true });

  /* ================= COUNTDOWN ================= */
  function startCountdown(){
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');

    function tick(){
      const diff = COUNTDOWN_TARGET.getTime() - Date.now();
      if (diff <= 0){
        dEl.textContent = '00'; hEl.textContent = '00'; mEl.textContent = '00'; sEl.textContent = '00';
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      dEl.textContent = String(d).padStart(2, '0');
      hEl.textContent = String(h).padStart(2, '0');
      mEl.textContent = String(m).padStart(2, '0');
      sEl.textContent = String(s).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ================= PLAYER ================= */
  const playToggle = document.getElementById('playToggle');
  const trackBtns = document.querySelectorAll('.track-btn');

  playToggle.addEventListener('click', () => {
    const a = audios[currentTrack];
    if (isPlaying){
      a.pause();
      isPlaying = false;
      player.classList.remove('playing');
    } else {
      a.play().catch(() => {});
      isPlaying = true;
      player.classList.add('playing');
    }
  });

  trackBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.track);
      if (idx === currentTrack) return;
      audios[currentTrack].pause();
      audios[currentTrack].currentTime = 0;
      currentTrack = idx;
      trackBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (isPlaying){
        audios[currentTrack].play().catch(() => {});
      }
    });
  });

  // if a track ends, just stop cleanly (player stays put so she can pick another)
  audios.forEach(a => {
    a.addEventListener('ended', () => {
      isPlaying = false;
      player.classList.remove('playing');
    });
  });

  /* ================= CHAT SCROLL REVEALS ================= */
  function initScrollReveals(){
    const chats = document.querySelectorAll('.chat');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          playChatSequence(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    chats.forEach(chat => observer.observe(chat));
  }

  function playChatSequence(chat){
    const typings = Array.from(chat.querySelectorAll('.typing'));
    const bubbles = Array.from(chat.querySelectorAll('.bubble'));
    let delay = 150;

    typings.forEach((typing, i) => {
      const bubble = bubbles[i];
      setTimeout(() => { typing.classList.add('show'); }, delay);
      delay += 750;
      setTimeout(() => {
        typing.classList.remove('show');
        bubble.classList.add('show');
      }, delay);
      delay += 450;
    });
  }

  /* ================= REELS ================= */
  function initReels(){
    const reels = document.querySelectorAll('.reel');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting){
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.5 });

    reels.forEach(r => observer.observe(r));

    document.querySelectorAll('.unmute').forEach(btn => {
      btn.addEventListener('click', () => {
        const video = btn.previousElementSibling;
        video.muted = !video.muted;
        btn.textContent = video.muted ? '🔇' : '🔊';
      });
    });
  }

  /* ================= GENERIC SCROLL REVEALS ================= */
  function initReveals(){
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.22 });
    els.forEach(el => obs.observe(el));
  }

  /* ================= HERO PARALLAX ================= */
  function initParallax(){
    if (reducedMotion) return;
    const heroTitle = document.querySelector('.hero-title');
    const heroHearts = document.querySelector('.hero-hearts');
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const y = window.scrollY;
      if (heroTitle) heroTitle.style.transform = `translateY(${y * 0.12}px)`;
      if (heroHearts) heroHearts.style.transform = `translateY(${y * 0.22}px)`;
    }, { passive: true });
  }

  /* ================= REEL TILT ON HOVER ================= */
  function initReelTilt(){
    if (reducedMotion || !canHover) return;
    document.querySelectorAll('.reel-section').forEach(section => {
      const reel = section.querySelector('.reel');
      if (!reel) return;
      section.addEventListener('mousemove', (e) => {
        const rect = reel.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        reel.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) scale(1.03)`;
      });
      section.addEventListener('mouseleave', () => {
        reel.style.transform = '';
      });
    });
  }

  /* ================= FINALE FLOATING EMOJI ================= */
  function initFinale(){
    const field = document.getElementById('floatField');
    const finale = document.querySelector('.finale');
    const pool = ['🫂', '💕', '🥰', '😘', '💗'];
    let spawning = false;
    let spawnTimer = null;

    function spawnOne(){
      const el = document.createElement('span');
      el.className = 'float-emoji';
      el.textContent = pool[Math.floor(Math.random() * pool.length)];
      const left = Math.random() * 100;
      const duration = 6 + Math.random() * 5;
      const drift = (Math.random() * 80 - 40) + 'px';
      el.style.left = left + '%';
      el.style.setProperty('--drift', drift);
      el.style.animationDuration = duration + 's';
      el.style.fontSize = (1 + Math.random() * 1.1) + 'rem';
      field.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000 + 200);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !spawning){
          spawning = true;
          spawnOne();
          spawnTimer = setInterval(spawnOne, 550);
        } else if (!entry.isIntersecting && spawning){
          spawning = false;
          clearInterval(spawnTimer);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(finale);
  }

});
