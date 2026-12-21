(() => {
  "use strict";

  const DEFAULT_CONFIG = {
    recipientName: "Minh Anh",
    birthdayDate: "20/12",
    pageTitle: "Chúc Mừng Sinh Nhật ✨",
    giftHint: "Có một món quà bí mật dành riêng cho {name} — chạm để mở",
    letter: {
      greeting: "Gửi Minh Anh thương mến,",
      paragraphs: [
        "Chúc mừng sinh nhật cô gái dịu dàng nhất của anh. Chúc em luôn rạng rỡ, bình an và thật hạnh phúc nhé!",
      ],
      signOff: "Thương em thật nhiều,",
      senderName: "Người luôn bên em",
      nextButtonText: "Mở điều bất ngờ tiếp theo ✨",
      skipButtonText: "Hiện toàn bộ",
      typewriterSpeedMs: 28,
    },
    celebration: {
      headlinePrefix: "Happy Birthday",
      subtitle: "Chúc em tuổi mới thật nhiều niềm vui và yêu thương!",
      photoHint: "Chạm vào bất kỳ bức ảnh nào để ngắm rõ hơn ✨",
    },
    music: {
      enabled: true,
      src: "",
      useMusicBoxFallback: true,
      volume: 0.65,
    },
    photos: [],
  };

  const rawCfg = window.BIRTHDAY_CONFIG || {};
  const CONFIG = {
    ...DEFAULT_CONFIG,
    ...rawCfg,
    letter: { ...DEFAULT_CONFIG.letter, ...(rawCfg.letter || {}) },
    celebration: {
      ...DEFAULT_CONFIG.celebration,
      ...(rawCfg.celebration || {}),
    },
    music: { ...DEFAULT_CONFIG.music, ...(rawCfg.music || {}) },
    photos: Array.isArray(rawCfg.photos) ? rawCfg.photos : [],
  };

  const el = {
    ambientLayer: document.getElementById("ambient-layer"),
    confettiCanvas: document.getElementById("confetti-canvas"),

    screenGift: document.getElementById("screen-gift"),
    screenLetter: document.getElementById("screen-letter"),
    screenCelebration: document.getElementById("screen-celebration"),

    giftDate: document.getElementById("gift-date"),
    giftTrigger: document.getElementById("gift-trigger"),
    giftTagName: document.getElementById("gift-tag-name"),
    giftHint: document.getElementById("gift-hint"),

    letterDate: document.getElementById("letter-date"),
    letterGreeting: document.getElementById("letter-greeting"),
    letterBody: document.getElementById("letter-body"),
    letterFooter: document.getElementById("letter-footer"),
    letterSignoff: document.getElementById("letter-signoff"),
    letterSender: document.getElementById("letter-sender"),
    skipTypewriterBtn: document.getElementById("skip-typewriter-btn"),
    toCelebrationBtn: document.getElementById("to-celebration-btn"),
    nextBtnText: document.getElementById("next-btn-text"),

    photoRain: document.getElementById("photo-rain"),
    rainFar: document.getElementById("rain-layer-far"),
    rainMid: document.getElementById("rain-layer-mid"),
    rainNear: document.getElementById("rain-layer-near"),

    heroDate: document.getElementById("hero-date"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroPhotoHint: document.getElementById("hero-photo-hint"),

    btnMusic: document.getElementById("btn-music"),
    btnConfetti: document.getElementById("btn-confetti"),
    btnReplay: document.getElementById("btn-replay"),

    photoModal: document.getElementById("photo-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalClose: document.getElementById("modal-close"),
    modalImg: document.getElementById("modal-img"),
  };

  /* ==================== 1. ĐỔ DỮ LIỆU TỪ CONFIG.JS ==================== */
  function hydrateContent() {
    const name = CONFIG.recipientName || "em";
    document.title = CONFIG.pageTitle || `Chúc Mừng Sinh Nhật ${name}`;

    el.giftDate.textContent = CONFIG.birthdayDate;
    el.letterDate.textContent = CONFIG.birthdayDate;
    el.heroDate.textContent = CONFIG.birthdayDate;

    el.giftHint.textContent = String(CONFIG.giftHint).replace(
      /\{name\}/g,
      name,
    );
    if (el.giftTagName) {
      el.giftTagName.textContent = name;
    }
    el.letterGreeting.textContent = CONFIG.letter.greeting;
    el.letterSignoff.textContent = CONFIG.letter.signOff;
    el.letterSender.textContent = CONFIG.letter.senderName;
    el.skipTypewriterBtn.textContent =
      CONFIG.letter.skipButtonText || "Hiện toàn bộ";
    el.nextBtnText.textContent = CONFIG.letter.nextButtonText;

    el.heroTitle.textContent = `${CONFIG.celebration.headlinePrefix}`;
    el.heroSubtitle.textContent = CONFIG.celebration.subtitle;
    el.heroPhotoHint.textContent = CONFIG.celebration.photoHint;

    if (!CONFIG.music.enabled) {
      el.btnMusic.classList.add("is-hidden");
    }
  }

  /* ==================== 2. HẠT BOKEH / TIM NỀN DỊU NHẸ ==================== */
  function initAmbientBackground() {
    const frag = document.createDocumentFragment();
    const isSmall = window.innerWidth < 640;
    const bokehCount = isSmall ? 8 : 12;
    const heartCount = isSmall ? 5 : 8;

    for (let i = 0; i < bokehCount; i += 1) {
      const orb = document.createElement("span");
      orb.className = "ambient-orb ambient-orb--bokeh";
      const size = 28 + Math.random() * 64;
      orb.style.width = `${size}px`;
      orb.style.height = `${size}px`;
      orb.style.left = `${Math.random() * 100}%`;
      orb.style.top = `${60 + Math.random() * 45}%`;
      orb.style.setProperty("--dur", `${16 + Math.random() * 14}s`);
      orb.style.setProperty("--delay", `${-Math.random() * 20}s`);
      orb.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 90}px`);
      orb.style.setProperty(
        "--max-opacity",
        (0.28 + Math.random() * 0.35).toFixed(2),
      );
      frag.appendChild(orb);
    }

    for (let i = 0; i < heartCount; i += 1) {
      const heart = document.createElement("span");
      heart.className = "ambient-orb ambient-orb--heart";
      heart.textContent = i % 3 === 0 ? "✦" : "♥";
      heart.style.left = `${4 + Math.random() * 92}%`;
      heart.style.top = `${70 + Math.random() * 35}%`;
      heart.style.setProperty("--size", `${12 + Math.random() * 14}px`);
      heart.style.setProperty("--dur", `${18 + Math.random() * 14}s`);
      heart.style.setProperty("--delay", `${-Math.random() * 22}s`);
      heart.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 70}px`);
      heart.style.setProperty(
        "--max-opacity",
        (0.25 + Math.random() * 0.28).toFixed(2),
      );
      frag.appendChild(heart);
    }

    el.ambientLayer.appendChild(frag);
  }

  /* ==================== 3. TRÌNH PHÁT NHẠC & HỘP NHẠC WEB AUDIO ==================== */
  const AudioManager = (() => {
    let isPlaying = false;
    let mode = "none"; // "mp3" | "musicbox" | "none"
    let audioEl = null;

    // Trạng thái hộp nhạc Web Audio
    let ctx = null;
    let masterGain = null;
    let loopTimer = null;
    let stepIndex = 0;

    // Giai điệu "Happy Birthday" tông F trưởng êm dịu (tần số Hz, số nhịp)
    const NOTE_FREQS = {
      C4: 261.63,
      D4: 293.66,
      E4: 329.63,
      F4: 349.23,
      G4: 392.0,
      A4: 440.0,
      Bb4: 466.16,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      C3: 130.81,
      F3: 174.61,
      G3: 196.0,
      Bb3: 233.08,
      A3: 220.0,
    };

    const MELODY = [
      ["C4", 0.75, "F3"],
      ["C4", 0.25],
      ["D4", 1.0, "C4"],
      ["C4", 1.0],
      ["F4", 1.0, "F3"],
      ["E4", 2.0, "C3"],
      ["C4", 0.75, "C3"],
      ["C4", 0.25],
      ["D4", 1.0, "G3"],
      ["C4", 1.0],
      ["G4", 1.0, "Bb3"],
      ["F4", 2.0, "F3"],
      ["C4", 0.75, "F3"],
      ["C4", 0.25],
      ["C5", 1.0, "A3"],
      ["A4", 1.0, "F3"],
      ["F4", 1.0, "Bb3"],
      ["E4", 1.0, "G3"],
      ["D4", 2.0, "Bb3"],
      ["Bb4", 0.75, "Bb3"],
      ["Bb4", 0.25],
      ["A4", 1.0, "F3"],
      ["F4", 1.0, "C4"],
      ["G4", 1.0, "C3"],
      ["F4", 2.4, "F3"],
    ];

    const BEAT_MS = 460;

    function updateButton() {
      el.btnMusic.classList.toggle("is-playing", isPlaying);
      el.btnMusic.setAttribute("aria-pressed", String(isPlaying));
      el.btnMusic.setAttribute(
        "title",
        isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền",
      );
    }

    function ensureAudioContext() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        masterGain = ctx.createGain();
        const targetVol = Math.min(
          1,
          Math.max(0.05, Number(CONFIG.music.volume) || 0.65),
        );
        masterGain.gain.value = targetVol * 0.24;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playChime(freq, durationSec, gainScale) {
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime;

      const oscMain = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const env = ctx.createGain();

      oscMain.type = "sine";
      oscMain.frequency.setValueAtTime(freq, now);

      oscHarm.type = "triangle";
      oscHarm.frequency.setValueAtTime(freq * 2, now);

      const harmGain = ctx.createGain();
      harmGain.gain.value = 0.16;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(gainScale, now + 0.018);
      env.gain.exponentialRampToValueAtTime(
        0.0001,
        now + Math.max(0.35, durationSec * 1.45),
      );

      oscMain.connect(env);
      oscHarm.connect(harmGain);
      harmGain.connect(env);
      env.connect(masterGain);

      oscMain.start(now);
      oscHarm.start(now);
      const stopAt = now + Math.max(0.4, durationSec * 1.55);
      oscMain.stop(stopAt);
      oscHarm.stop(stopAt);
    }

    function scheduleNextNote() {
      if (!isPlaying || mode !== "musicbox") return;
      const item = MELODY[stepIndex];
      const noteName = item[0];
      const beats = item[1];
      const bassName = item[2];

      const durSec = (beats * BEAT_MS) / 1000;
      if (NOTE_FREQS[noteName]) {
        playChime(NOTE_FREQS[noteName], durSec, 0.9);
      }
      if (bassName && NOTE_FREQS[bassName]) {
        playChime(NOTE_FREQS[bassName], durSec * 1.6, 0.34);
      }

      stepIndex = (stepIndex + 1) % MELODY.length;
      const extraPause = stepIndex === 0 ? 750 : 0;
      loopTimer = window.setTimeout(
        scheduleNextNote,
        beats * BEAT_MS + extraPause,
      );
    }

    function startMusicBox() {
      if (!CONFIG.music.useMusicBoxFallback) return;
      const audioCtx = ensureAudioContext();
      if (!audioCtx) return;
      mode = "musicbox";
      isPlaying = true;
      window.clearTimeout(loopTimer);
      scheduleNextNote();
      updateButton();
    }

    function stopMusicBox() {
      window.clearTimeout(loopTimer);
      loopTimer = null;
    }

    function initMp3IfConfigured() {
      const src =
        typeof CONFIG.music.src === "string" ? CONFIG.music.src.trim() : "";
      if (!src) return false;

      if (!audioEl) {
        audioEl = new Audio();
        audioEl.loop = true;
        audioEl.preload = "metadata";
        audioEl.volume = Math.min(
          1,
          Math.max(0.05, Number(CONFIG.music.volume) || 0.65),
        );
        audioEl.addEventListener("error", () => {
          // Tự động chuyển êm sang hộp nhạc, không báo lỗi khó chịu
          audioEl = null;
          if (isPlaying && CONFIG.music.useMusicBoxFallback) {
            startMusicBox();
          } else {
            isPlaying = false;
            mode = "none";
            updateButton();
          }
        });
        audioEl.src = src;
      }
      return true;
    }

    function start() {
      if (!CONFIG.music.enabled) return;
      if (isPlaying) return;

      const hasMp3 = initMp3IfConfigured();
      if (hasMp3 && audioEl) {
        mode = "mp3";
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              isPlaying = true;
              updateButton();
            })
            .catch(() => {
              if (CONFIG.music.useMusicBoxFallback) {
                startMusicBox();
              } else {
                isPlaying = false;
                updateButton();
              }
            });
        } else {
          isPlaying = true;
          updateButton();
        }
        return;
      }

      if (CONFIG.music.useMusicBoxFallback) {
        startMusicBox();
      }
    }

    function pause() {
      isPlaying = false;
      stopMusicBox();
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      updateButton();
    }

    function toggle() {
      if (isPlaying) {
        pause();
      } else {
        start();
      }
    }

    function reset() {
      pause();
      stepIndex = 0;
      if (audioEl) {
        try {
          audioEl.currentTime = 0;
        } catch (_err) {
          // Bỏ qua nếu trình duyệt chưa cho seek
        }
      }
    }

    return { start, pause, toggle, reset };
  })();

  /* ==================== 4. HIỆU ỨNG PHÁO GIẤY CANVAS 60FPS ==================== */
  const ConfettiEngine = (() => {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    const COLORS = [
      "#F7B2C4",
      "#E27D9B",
      "#FDE2B8",
      "#E8B87D",
      "#FFF5F7",
      "#DFC6EC",
      "#F6C2B8",
    ];

    let particles = [];
    let rafId = null;
    let lastTime = 0;
    let width = 0;
    let height = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnParticle(originX, originY, angleRad, speed, isHeart) {
      const shapes = isHeart ? ["heart"] : ["rect", "circle", "heart"];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angleRad) * speed,
        vy: Math.sin(angleRad) * speed,
        size: shape === "heart" ? 7 + Math.random() * 5 : 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.06 + Math.random() * 0.08,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.985,
        alpha: 1,
        life: 0,
        maxLife: 130 + Math.random() * 90,
        shape,
      });
    }

    function drawHeart(size) {
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.15, s * 0.65, 0, s * 1.2);
      ctx.bezierCurveTo(s * 1.15, s * 0.65, s, -s * 0.4, 0, s * 0.4);
      ctx.closePath();
      ctx.fill();
    }

    function tick(now) {
      if (!lastTime) lastTime = now;
      const dtSec = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      // Chuẩn hóa về mốc 60fps để mượt và đồng nhất trên màn 60/120/144Hz
      const step = dtSec * 60;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += step;
        const dragFactor = Math.pow(p.drag, step);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * step;
        p.wobble += p.wobbleSpeed * step;
        p.x += (p.vx + Math.sin(p.wobble) * 0.65) * step;
        p.y += p.vy * step;
        p.rotation += p.vRot * step;

        const fadeStart = p.maxLife * 0.7;
        if (p.life > fadeStart) {
          p.alpha = Math.max(
            0,
            1 - (p.life - fadeStart) / (p.maxLife - fadeStart),
          );
        }

        if (p.alpha <= 0.02 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.scale(Math.cos(p.wobble), 1);
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(p.size);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTime = 0;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function ensureRunning() {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function burstFromElement(targetEl, count = 65) {
      const rect = targetEl.getBoundingClientRect();
      const ox = rect.left + rect.width / 2;
      const oy = rect.top + rect.height * 0.38;
      for (let i = 0; i < count; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.65;
        const speed = 5 + Math.random() * 8.5;
        spawnParticle(ox, oy, angle, speed, i % 4 === 0);
      }
      ensureRunning();
    }

    function celebrationSalvo() {
      const countSide = window.innerWidth < 640 ? 32 : 48;
      // Pháo hai bên bắn chéo lên
      for (let i = 0; i < countSide; i += 1) {
        spawnParticle(
          width * 0.08,
          height * 0.72,
          -Math.PI / 3 + (Math.random() - 0.5) * 0.55,
          7 + Math.random() * 8,
          i % 5 === 0,
        );
        spawnParticle(
          width * 0.92,
          height * 0.72,
          (-2 * Math.PI) / 3 + (Math.random() - 0.5) * 0.55,
          7 + Math.random() * 8,
          i % 5 === 0,
        );
      }
      // Mưa hoa giấy nhẹ từ đỉnh
      const countTop = window.innerWidth < 640 ? 22 : 34;
      for (let i = 0; i < countTop; i += 1) {
        spawnParticle(
          Math.random() * width,
          -10 - Math.random() * 40,
          Math.PI / 2 + (Math.random() - 0.5) * 0.4,
          2 + Math.random() * 3,
          i % 4 === 0,
        );
      }
      ensureRunning();
    }

    function clear() {
      particles = [];
      lastTime = 0;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    resize();
    window.addEventListener("resize", resize);

    return { burstFromElement, celebrationSalvo, clear };
  })();

  /* ==================== 5. HIỆU ỨNG GÕ CHỮ (MÀN HÌNH 2) ==================== */
  const TypewriterController = (() => {
    let timer = null;
    let cursorEl = null;
    let isDone = false;

    function clearTimer() {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    }

    function finish() {
      clearTimer();
      isDone = true;
      if (cursorEl && cursorEl.parentNode) {
        cursorEl.remove();
      }
      el.skipTypewriterBtn.classList.add("is-hidden");
      el.letterFooter.classList.add("is-visible");
    }

    function renderAllInstant() {
      clearTimer();
      const paragraphs = CONFIG.letter.paragraphs;
      el.letterBody.innerHTML = "";
      paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        el.letterBody.appendChild(p);
      });
      finish();
    }

    function start() {
      clearTimer();
      isDone = false;
      el.letterBody.innerHTML = "";
      el.letterFooter.classList.remove("is-visible");
      el.skipTypewriterBtn.classList.remove("is-hidden");

      const paragraphs = CONFIG.letter.paragraphs;
      if (!paragraphs.length) {
        finish();
        return;
      }

      cursorEl = document.createElement("span");
      cursorEl.className = "type-cursor";
      cursorEl.setAttribute("aria-hidden", "true");

      const baseSpeed = Math.max(
        12,
        Number(CONFIG.letter.typewriterSpeedMs) || 28,
      );
      let pIdx = 0;
      let cIdx = 0;
      let currentP = null;
      let textNode = null;

      function createParagraph() {
        currentP = document.createElement("p");
        textNode = document.createTextNode("");
        currentP.appendChild(textNode);
        currentP.appendChild(cursorEl);
        el.letterBody.appendChild(currentP);
      }

      createParagraph();

      function step() {
        if (isDone) return;
        const fullText = paragraphs[pIdx];

        if (cIdx < fullText.length) {
          const ch = fullText.charAt(cIdx);
          textNode.nodeValue += ch;
          cIdx += 1;

          let delay = baseSpeed;
          if (ch === "." || ch === "!" || ch === "?") delay = baseSpeed * 5;
          else if (ch === ",") delay = baseSpeed * 2.5;
          timer = window.setTimeout(step, delay);
          return;
        }

        // Sang đoạn tiếp theo
        pIdx += 1;
        if (pIdx < paragraphs.length) {
          cIdx = 0;
          timer = window.setTimeout(() => {
            if (isDone) return;
            createParagraph();
            step();
          }, 260);
        } else {
          finish();
        }
      }

      timer = window.setTimeout(step, 340);
    }

    function reset() {
      clearTimer();
      isDone = false;
      el.letterBody.innerHTML = "";
      el.letterFooter.classList.remove("is-visible");
      el.skipTypewriterBtn.classList.remove("is-hidden");
    }

    return { start, renderAllInstant, reset, stop: clearTimer };
  })();

  /* ==================== 6. MODAL PHÓNG TO ẢNH ==================== */
  const ModalController = (() => {
    let lastFocused = null;
    let isOpen = false;
    let closeTimer = null;
    let openedViaKeyboard = false;

    function open(photo, triggerBtn, viaKeyboard = false) {
      if (!photo) return;
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }

      lastFocused = triggerBtn || document.activeElement;
      openedViaKeyboard = Boolean(viaKeyboard);
      el.modalImg.src = photo.src;
      el.modalImg.alt = "Ảnh kỷ niệm";

      el.photoModal.hidden = false;
      isOpen = true;
      PhotoRainController.clearHovered();
      PhotoRainController.setPaused(true);

      // Dùng double rAF để tránh ép synchronous reflow
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (isOpen) {
            el.photoModal.classList.add("is-open");
          }
        });
      });

      if (openedViaKeyboard) {
        window.setTimeout(
          () => el.modalClose.focus({ preventScroll: true }),
          80,
        );
      }
    }

    function close(viaKeyboard = false) {
      if (!isOpen) return;
      isOpen = false;
      el.photoModal.classList.remove("is-open");

      // Luôn thả trạng thái hover & tiếp tục mưa ảnh mượt mà ngay khi đóng modal
      PhotoRainController.clearHovered();
      PhotoRainController.setPaused(false);

      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
      }
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        if (!isOpen) {
          el.photoModal.hidden = true;
        }
      }, 300);

      // Chỉ trả focus về ảnh khi mở & đóng bằng bàn phím — tránh làm kẹt focus/pause bằng chuột/chạm
      if (
        viaKeyboard &&
        openedViaKeyboard &&
        lastFocused &&
        typeof lastFocused.focus === "function"
      ) {
        lastFocused.focus({ preventScroll: true });
      } else if (
        document.activeElement &&
        typeof document.activeElement.blur === "function"
      ) {
        document.activeElement.blur();
      }
    }

    el.modalBackdrop.addEventListener("click", () => close(false));
    el.modalClose.addEventListener("click", (event) =>
      close(event.detail === 0),
    );
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) {
        close(true);
      }
    });

    return { open, close };
  })();

  /* ==================== 7. MƯA ẢNH POLAROID 3 LỚP MƯỢT 60–120FPS ==================== */
  const PhotoRainController = (() => {
    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    let currentBucket = "";
    let built = false;
    let items = [];
    let photoQueue = [];
    let queueIndex = 0;
    let rafId = null;
    let lastTime = 0;
    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;
    let globalSpeedScale = 1;
    let targetSpeedScale = 1;

    function nextPhoto() {
      const photos = CONFIG.photos;
      if (!photos.length) return null;
      if (!photoQueue.length || queueIndex >= photoQueue.length) {
        photoQueue = shuffle(photos);
        queueIndex = 0;
      }
      const p = photoQueue[queueIndex];
      queueIndex += 1;
      return p;
    }

    function getBucket() {
      const w = window.innerWidth;
      if (w < 640) return "mobile";
      if (w < 1024) return "tablet";
      return "desktop";
    }

    function shuffle(list) {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function setPaused(paused) {
      targetSpeedScale = paused ? 0 : 1;
      if (!paused && built && rafId === null) {
        startLoop();
      }
    }

    function clearHovered() {
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        item.isHovered = false;
        item.slot.classList.remove("is-elevated");
      }
    }

    function applyTransform(item) {
      const swayX = Math.sin(item.swayPhase) * item.swayAmp;
      const x = (item.lanePct / 100) * viewportW - item.width / 2 + swayX;
      item.slot.style.transform = `translate3d(${x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0)`;
    }

    function tick(now) {
      if (!built) {
        rafId = null;
        return;
      }

      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Giảm tốc / tăng tốc êm ái khi mở và đóng modal
      const lerpGlobal = 1 - Math.exp(-9.5 * dt);
      globalSpeedScale += (targetSpeedScale - globalSpeedScale) * lerpGlobal;
      if (Math.abs(targetSpeedScale - globalSpeedScale) < 0.004) {
        globalSpeedScale = targetSpeedScale;
      }

      const motionFactor =
        reducedMotionQuery && reducedMotionQuery.matches ? 0.35 : 1;
      const effectiveGlobal = globalSpeedScale * motionFactor;
      const lerpHover = 1 - Math.exp(-12 * dt);

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        const hoverTarget = item.isHovered ? 0 : 1;
        item.hoverScale += (hoverTarget - item.hoverScale) * lerpHover;
        if (Math.abs(hoverTarget - item.hoverScale) < 0.005) {
          item.hoverScale = hoverTarget;
        }

        const speedScale = effectiveGlobal * item.hoverScale;
        if (speedScale > 0.001) {
          item.y += item.speed * speedScale * dt;
          item.swayPhase += item.swaySpeed * speedScale * dt;

          if (item.y > viewportH + 40) {
            item.y = -item.height - 16 - Math.random() * 48;
            item.lanePct = Math.min(
              93,
              Math.max(7, item.baseLanePct + (Math.random() - 0.5) * 4),
            );
            // Xoay vòng ảnh mới khi thẻ ở ngoài màn hình để hiện đủ cả 17 ảnh
            const next = nextPhoto();
            if (next && next.src !== item.photo.src) {
              item.photo = next;
              item.img.src = next.src;
            }
          }
          applyTransform(item);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId === null && built) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    }

    function createPolaroidItem(photo, cfg) {
      const slot = document.createElement("div");
      slot.className = "polaroid-slot";
      slot.style.setProperty("--card-w", `${cfg.width}px`);
      slot.style.setProperty("--tilt", `${cfg.tilt}deg`);
      slot.style.setProperty("--card-opacity", String(cfg.opacity));

      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.setAttribute("aria-label", "Xem ảnh kỷ niệm");

      const imgWrap = document.createElement("div");
      imgWrap.className = "polaroid-img-wrap";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = "Ảnh kỷ niệm";
      img.loading = "eager";
      img.decoding = "async";
      imgWrap.appendChild(img);

      card.appendChild(imgWrap);

      const item = {
        slot,
        card,
        img,
        photo,
        baseLanePct: cfg.lanePct,
        lanePct: cfg.lanePct,
        width: cfg.width,
        height: Math.round(cfg.width * 1.52),
        y: cfg.startY,
        speed: cfg.speed,
        swayAmp: cfg.swayAmp,
        swaySpeed: cfg.swaySpeed,
        swayPhase: cfg.swayPhase,
        isHovered: false,
        hoverScale: 1,
      };

      // Chỉ hãm nhẹ tốc độ khi rê chuột máy tính (tránh lỗi dính hover trên điện thoại)
      slot.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse" && targetSpeedScale > 0) {
          item.isHovered = true;
          slot.classList.add("is-elevated");
        }
      });

      slot.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") {
          item.isHovered = false;
          slot.classList.remove("is-elevated");
        }
      });

      card.addEventListener("click", (event) => {
        const viaKeyboard = event.detail === 0;
        ModalController.open(item.photo, card, viaKeyboard);
      });

      slot.appendChild(card);
      applyTransform(item);
      return item;
    }

    function clearLayers() {
      el.rainFar.innerHTML = "";
      el.rainMid.innerHTML = "";
      el.rainNear.innerHTML = "";
      items = [];
    }

    function build() {
      const photos = CONFIG.photos;
      stopLoop();
      clearLayers();
      if (!photos.length) return;

      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      globalSpeedScale = 1;
      targetSpeedScale = 1;

      const bucket = getBucket();
      currentBucket = bucket;
      built = true;

      photoQueue = shuffle(photos);
      queueIndex = 0;

      const presets =
        bucket === "desktop"
          ? {
              far: {
                lanes: [8, 52, 22, 74, 38, 88, 16, 64],
                widthRange: [104, 126],
                speedRange: [28, 38],
                swayRange: [10, 18],
                opacity: 0.62,
              },
              mid: {
                lanes: [14, 78, 34, 90, 50, 24, 66],
                widthRange: [132, 162],
                speedRange: [44, 58],
                swayRange: [14, 24],
                opacity: 0.86,
              },
              near: {
                lanes: [6, 94, 15, 85, 9, 91],
                widthRange: [156, 184],
                speedRange: [62, 78],
                swayRange: [12, 20],
                opacity: 0.98,
              },
            }
          : bucket === "tablet"
            ? {
                far: {
                  lanes: [10, 56, 26, 82, 42, 70],
                  widthRange: [94, 114],
                  speedRange: [26, 36],
                  swayRange: [8, 14],
                  opacity: 0.6,
                },
                mid: {
                  lanes: [14, 84, 36, 66, 50],
                  widthRange: [120, 142],
                  speedRange: [40, 52],
                  swayRange: [10, 18],
                  opacity: 0.85,
                },
                near: {
                  lanes: [8, 92, 18, 82, 12],
                  widthRange: [132, 156],
                  speedRange: [54, 68],
                  swayRange: [10, 16],
                  opacity: 0.97,
                },
              }
            : {
                far: {
                  lanes: [14, 62, 34, 86, 50],
                  widthRange: [84, 100],
                  speedRange: [24, 34],
                  swayRange: [6, 12],
                  opacity: 0.56,
                },
                mid: {
                  lanes: [18, 82, 44, 66],
                  widthRange: [102, 120],
                  speedRange: [38, 50],
                  swayRange: [8, 14],
                  opacity: 0.8,
                },
                near: {
                  lanes: [12, 88, 20, 80, 14],
                  widthRange: [114, 132],
                  speedRange: [50, 64],
                  swayRange: [7, 13],
                  opacity: 0.95,
                },
              };

      const mountLayer = (container, preset) => {
        const count = preset.lanes.length;
        const frag = document.createDocumentFragment();
        const span = viewportH + 220;

        preset.lanes.forEach((laneX, idx) => {
          const width = Math.round(
            preset.widthRange[0] +
              Math.random() * (preset.widthRange[1] - preset.widthRange[0]),
          );
          const speed =
            preset.speedRange[0] +
            Math.random() * (preset.speedRange[1] - preset.speedRange[0]);
          const swayAmp =
            preset.swayRange[0] +
            Math.random() * (preset.swayRange[1] - preset.swayRange[0]);
          const swaySpeed = 0.55 + Math.random() * 0.45;
          const swayPhase = Math.random() * Math.PI * 2;
          const tilt = Number(
            ((idx % 2 === 0 ? -1 : 1) * (3.5 + Math.random() * 7.5)).toFixed(1),
          );
          const lanePct = Math.min(
            93,
            Math.max(7, laneX + (Math.random() - 0.5) * 3.5),
          );
          // Phân bố đều chiều dọc để ngay khi mở Màn 3 ảnh đã trải đẹp toàn khung
          const startY = -140 + ((idx + Math.random() * 0.35) / count) * span;

          const item = createPolaroidItem(nextPhoto(), {
            lanePct,
            width,
            startY,
            speed,
            swayAmp,
            swaySpeed,
            swayPhase,
            tilt,
            opacity: preset.opacity,
          });
          items.push(item);
          frag.appendChild(item.slot);
        });

        container.appendChild(frag);
      };

      mountLayer(el.rainFar, presets.far);
      mountLayer(el.rainMid, presets.mid);
      mountLayer(el.rainNear, presets.near);
      startLoop();
    }

    function reset() {
      built = false;
      stopLoop();
      clearLayers();
      globalSpeedScale = 1;
      targetSpeedScale = 1;
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        lastTime = 0;
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (!built) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!built) return;
        viewportW = window.innerWidth;
        viewportH = window.innerHeight;
        if (getBucket() !== currentBucket) {
          build();
        } else {
          for (let i = 0; i < items.length; i += 1) {
            applyTransform(items[i]);
          }
        }
      }, 180);
    });

    return { build, reset, setPaused, clearHovered };
  })();

  /* ==================== 8. ĐIỀU PHỐI 3 MÀN HÌNH ==================== */
  let currentScreen = "gift";
  let isOpeningGift = false;

  function goToScreen(name) {
    currentScreen = name;
    const map = {
      gift: el.screenGift,
      letter: el.screenLetter,
      celebration: el.screenCelebration,
    };

    Object.entries(map).forEach(([key, section]) => {
      const active = key === name;
      section.classList.toggle("is-active", active);
      section.setAttribute("aria-hidden", String(!active));
    });

    const onCelebration = name === "celebration";
    el.btnConfetti.classList.toggle("is-hidden", name === "gift");
    el.btnReplay.classList.toggle("is-hidden", !onCelebration);
  }

  function handleOpenGift() {
    if (isOpeningGift || currentScreen !== "gift") return;
    isOpeningGift = true;

    el.giftTrigger.classList.add("is-opening");
    AudioManager.start();

    window.setTimeout(() => {
      ConfettiEngine.burstFromElement(
        el.giftTrigger,
        window.innerWidth < 640 ? 52 : 78,
      );
    }, 210);

    window.setTimeout(() => {
      goToScreen("letter");
      TypewriterController.start();
    }, 1040);
  }

  function handleToCelebration() {
    TypewriterController.stop();
    PhotoRainController.build();
    goToScreen("celebration");
    window.setTimeout(() => {
      ConfettiEngine.celebrationSalvo();
    }, 220);
  }

  function handleReplay() {
    ModalController.close();
    AudioManager.reset();
    ConfettiEngine.clear();
    TypewriterController.reset();
    PhotoRainController.reset();
    el.giftTrigger.classList.remove("is-opening");
    isOpeningGift = false;
    goToScreen("gift");
  }

  function bindEvents() {
    el.giftTrigger.addEventListener("click", handleOpenGift);
    el.skipTypewriterBtn.addEventListener("click", () =>
      TypewriterController.renderAllInstant(),
    );
    el.toCelebrationBtn.addEventListener("click", handleToCelebration);

    el.btnMusic.addEventListener("click", () => AudioManager.toggle());
    el.btnConfetti.addEventListener("click", () =>
      ConfettiEngine.celebrationSalvo(),
    );
    el.btnReplay.addEventListener("click", handleReplay);
  }

  /* ==================== KHỞI CHẠY ==================== */
  hydrateContent();
  initAmbientBackground();
  bindEvents();
})();
