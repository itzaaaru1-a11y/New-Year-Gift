(function () {
  const CFG = window.LOVE_CONFIG;

  /* =========================================================
     1. ROMANTIC WEB AUDIO ENGINE (Music + Cute Sound Effects)
  ========================================================= */
  class RomanticAudio {
    constructor() {
      this.ctx = null;
      this.isMuted = false;
      this.isPlayingMusic = false;
      this.bgmEl = null;
      this.chordTimer = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    startMusic() {
      if (this.isPlayingMusic) return;
      this.init();
      this.isPlayingMusic = true;

      if (CFG.musicUrl) {
        this.bgmEl = new Audio(CFG.musicUrl);
        this.bgmEl.loop = true;
        this.bgmEl.volume = 0.45;
        this.bgmEl.play().catch(() => {});
        return;
      }

      // Lush Romantic Ambient Piano / Music-Box Progression (Fmaj7 -> Cmaj7 -> Am7 -> G6)
      const chords = [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [130.81, 196.0, 246.94, 329.63], // Cmaj7
        [110.0, 164.81, 196.0, 261.63],  // Am7
        [98.0, 146.83, 196.0, 246.94]    // G6
      ];
      let step = 0;

      const playChord = () => {
        if (!this.isPlayingMusic || this.isMuted || !this.ctx) return;
        const notes = chords[step % chords.length];
        step++;
        notes.forEach((freq, idx) => {
          setTimeout(() => this.playSoftNote(freq, 2.6, 0.032), idx * 140);
        });
      };

      playChord();
      this.chordTimer = setInterval(playChord, 3200);
    }

    playSoftNote(freq, duration = 1.4, volume = 0.05) {
      if (this.isMuted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    playChime(pitchMultiplier = 1) {
      this.init();
      if (this.isMuted || !this.ctx) return;
      this.playSoftNote(523.25 * pitchMultiplier, 0.45, 0.07);
      setTimeout(() => this.playSoftNote(659.25 * pitchMultiplier, 0.55, 0.06), 70);
    }

    playFireworkPop() {
      if (this.isMuted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.35);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.bgmEl) this.bgmEl.muted = this.isMuted;
      return this.isMuted;
    }
  }

  const audio = new RomanticAudio();

  /* =========================================================
     2. PHOTO LOADER WITH ARTISTIC FALLBACK + LIVE UPLOAD
  ========================================================= */
  let resolvedMainPhoto = null;

  function createFallbackPortraitCanvas() {
    const c = document.createElement("canvas");
    c.width = 500;
    c.height = 500;
    const g = c.getContext("2d");

    const grad = g.createRadialGradient(250, 210, 30, 250, 250, 260);
    grad.addColorStop(0, "#ff5c8d");
    grad.addColorStop(0.55, "#8f113b");
    grad.addColorStop(1, "#1f030d");
    g.fillStyle = grad;
    g.fillRect(0, 0, 500, 500);

    g.fillStyle = "rgba(255, 240, 245, 0.92)";
    g.font = "bold 74px serif";
    g.textAlign = "center";
    g.fillText("❤️", 250, 235);

    g.fillStyle = "#f5d08a";
    g.font = "600 26px Georgia, serif";
    g.fillText(CFG.girlfriendName, 250, 305);

    g.fillStyle = "rgba(255,255,255,0.75)";
    g.font = "15px sans-serif";
    g.fillText("Tap 📷 at top-right to preview with her photo", 250, 345);
    return c;
  }

  function loadImageAsset(src, onReady) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => onReady(img);
    img.onerror = () => onReady(createFallbackPortraitCanvas());
    img.src = src;
  }

  function applyMainPhoto(source) {
    resolvedMainPhoto = source;
    const finaleImg = document.getElementById("finalePhotoImg");
    if (source instanceof HTMLCanvasElement) {
      finaleImg.src = source.toDataURL("image/png");
    } else {
      finaleImg.src = source.src;
    }
    if (currentScene === 3) startHeartPhotoMorph();
  }

  loadImageAsset(CFG.mainPhoto, applyMainPhoto);

  // Instant Photo Preview Button (so user can test before uploading to GitHub)
  const quickInput = document.getElementById("quickPhotoInput");
  document.getElementById("uploadPhotoBtn").addEventListener("click", () => quickInput.click());
  quickInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => applyMainPhoto(img);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  /* =========================================================
     3. AMBIENT BACKGROUND PARTICLES, PETALS & TOUCH BURSTS
  ========================================================= */
  const ambientCanvas = document.getElementById("ambientCanvas");
  const actx = ambientCanvas.getContext("2d");
  const fxCanvas = document.getElementById("fxCanvas");
  const fctx = fxCanvas.getContext("2d");

  let W = window.innerWidth;
  let H = window.innerHeight;

  function resizeCanvases() {
    W = window.innerWidth;
    H = window.innerHeight;
    ambientCanvas.width = W;
    ambientCanvas.height = H;
    fxCanvas.width = W;
    fxCanvas.height = H;
  }
  resizeCanvases();
  window.addEventListener("resize", resizeCanvases);

  const ambientParticles = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1.5 + Math.random() * 3,
    vy: -0.25 - Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.35,
    type: i % 5 === 0 ? "petal" : i % 3 === 0 ? "heart" : "spark",
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.5
  }));

  const interactiveEffects = []; // Touch ripples, webs, burst hearts & fireworks

  function spawnTouchMagic(x, y) {
    interactiveEffects.push({ type: "ring", x, y, r: 4, maxR: 110, alpha: 0.9 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 1.5 + Math.random() * 2.8;
      interactiveEffects.push({
        type: "spark",
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 0.8,
        alpha: 1,
        char: i % 2 === 0 ? "❤️" : "✨"
      });
    }
  }

  window.addEventListener("pointerdown", (e) => {
    if (e.isPrimary) spawnTouchMagic(e.clientX, e.clientY);
  });

  function spawnFirework(x, y) {
    audio.playFireworkPop();
    const colors = ["#f5d08a", "#ff2a6d", "#ff85a2", "#fff3b0", "#ff4d6d"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 48; i++) {
      const angle = (i / 48) * Math.PI * 2 + Math.random() * 0.1;
      const speed = 1.8 + Math.random() * 4.5;
      interactiveEffects.push({
        type: "fw",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        size: 2.2 + Math.random() * 2
      });
    }
  }

  function renderGlobalEffects(now) {
    actx.clearRect(0, 0, W, H);
    fctx.clearRect(0, 0, W, H);

    // Ambient floating dust, hearts & petals
    for (const p of ambientParticles) {
      p.y += p.type === "petal" ? Math.abs(p.vy) * 1.4 : p.vy;
      p.x += p.vx + Math.sin(now * 0.0012 + p.phase) * 0.3;

      if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }

      actx.save();
      actx.globalAlpha = p.alpha;
      if (p.type === "spark") {
        actx.fillStyle = "#f5d08a";
        actx.beginPath();
        actx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        actx.fill();
      } else if (p.type === "heart") {
        actx.font = "12px serif";
        actx.fillText("❤️", p.x, p.y);
      } else {
        actx.fillStyle = "#d91b5c";
        actx.translate(p.x, p.y);
        actx.rotate(now * 0.001 + p.phase);
        actx.beginPath();
        actx.ellipse(0, 0, 6, 3.5, 0, 0, Math.PI * 2);
        actx.fill();
      }
      actx.restore();
    }

    // Foreground bursts & fireworks
    for (let i = interactiveEffects.length - 1; i >= 0; i--) {
      const fx = interactiveEffects[i];
      if (fx.type === "ring") {
        fx.r += 4.5;
        fx.alpha -= 0.03;
        if (fx.alpha <= 0) { interactiveEffects.splice(i, 1); continue; }
        fctx.save();
        fctx.strokeStyle = `rgba(245, 208, 138, ${fx.alpha})`;
        fctx.lineWidth = 1.6;
        fctx.beginPath();
        fctx.arc(fx.x, fx.y, fx.r, 0, Math.PI * 2);
        fctx.stroke();
        fctx.restore();
      } else if (fx.type === "spark") {
        fx.x += fx.vx;
        fx.y += fx.vy;
        fx.alpha -= 0.025;
        if (fx.alpha <= 0) { interactiveEffects.splice(i, 1); continue; }
        fctx.save();
        fctx.globalAlpha = fx.alpha;
        fctx.font = "14px serif";
        fctx.fillText(fx.char, fx.x, fx.y);
        fctx.restore();
      } else if (fx.type === "fw") {
        fx.x += fx.vx;
        fx.y += fx.vy;
        fx.vy += 0.055; // gravity
        fx.vx *= 0.98;
        fx.alpha -= 0.016;
        if (fx.alpha <= 0) { interactiveEffects.splice(i, 1); continue; }
        fctx.save();
        fctx.globalAlpha = fx.alpha;
        fctx.fillStyle = fx.color;
        fctx.beginPath();
        fctx.arc(fx.x, fx.y, fx.size, 0, Math.PI * 2);
        fctx.fill();
        fctx.restore();
      }
    }

    requestAnimationFrame(renderGlobalEffects);
  }
  requestAnimationFrame(renderGlobalEffects);

  /* =========================================================
     4. SCENE NAVIGATION & PERSONALIZATION HYDRATION
  ========================================================= */
  let currentScene = 1;
  const totalScenes = 10;
  let fireworkInterval = null;

  function hydrateTextFromConfig() {
    document.title = CFG.pageTitle;
    document.getElementById("entryDateBadge").textContent = `✨ ${CFG.specialDate} • For ${CFG.girlfriendName} ✨`;
    document.getElementById("entrySubtitle").textContent = CFG.entrySubtitle;
    document.getElementById("entryBtnLabel").textContent = CFG.entryButtonText;
    document.getElementById("roseQuoteText").textContent = CFG.roseQuote;
    document.getElementById("photoRevealCaption").textContent = CFG.photoRevealCaption;
    document.getElementById("finalHeadline").textContent = CFG.finalHeadline;
    document.getElementById("finalMessage").textContent = CFG.finalMessage;
    document.getElementById("climaxHeadline").textContent = CFG.climaxHeadline;
    document.getElementById("climaxSubtext").textContent = CFG.climaxSubtext;

    // Build Chapter Drawer
    const list = document.getElementById("chapterList");
    for (let i = 1; i <= totalScenes; i++) {
      const sec = document.getElementById(`scene-${i}`);
      const btn = document.createElement("button");
      btn.className = "chapter-item";
      btn.textContent = sec.dataset.title || `Chapter ${i}`;
      btn.onclick = () => {
        document.getElementById("chapterDrawer").classList.remove("open");
        goToScene(i);
      };
      list.appendChild(btn);
    }
  }

  function goToScene(num) {
    if (num < 1 || num > totalScenes) return;
    currentScene = num;

    document.querySelectorAll(".scene").forEach((s) => s.classList.remove("active"));
    document.getElementById(`scene-${num}`).classList.add("active");

    const hud = document.getElementById("hud");
    if (num === 1) hud.classList.add("hidden");
    else hud.classList.remove("hidden");

    document.getElementById("stepCounter").textContent = `${String(num).padStart(2, "0")} / ${totalScenes}`;
    document.getElementById("progressFill").style.width = `${(num / totalScenes) * 100}%`;

    document.querySelectorAll(".chapter-item").forEach((item, idx) => {
      item.classList.toggle("active", idx + 1 === num);
    });

    // Clear finale fireworks if leaving scene 10
    if (num !== 10 && fireworkInterval) {
      clearInterval(fireworkInterval);
      fireworkInterval = null;
    }

    // Scene-specific triggers
    if (num === 3) startHeartPhotoMorph();
    if (num === 7) startInfinityCounter();
    if (num === 8) renderQuizQuestion(0);
    if (num === 9) animateTimeline();
    if (num === 10) startFinaleShow();
  }

  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playChime(1.1);
      goToScene(Number(btn.dataset.next));
    });
  });

  // HUD Controls
  document.getElementById("chaptersBtn").onclick = () =>
    document.getElementById("chapterDrawer").classList.add("open");
  document.getElementById("closeDrawerBtn").onclick = () =>
    document.getElementById("chapterDrawer").classList.remove("open");

  document.getElementById("soundToggleBtn").onclick = (e) => {
    const muted = audio.toggleMute();
    e.currentTarget.textContent = muted ? "🔇" : "🔊";
  };

  /* =========================================================
     5. SCENE 1: SECRET ENTRY
  ========================================================= */
  document.getElementById("openSurpriseBtn").addEventListener("click", () => {
    audio.startMusic();
    audio.playChime(1.2);
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnTouchMagic(W * (0.25 + i * 0.16), H * 0.45), i * 110);
    }
    setTimeout(() => goToScene(2), 450);
  });

  /* =========================================================
     6. SCENE 2: MAGICAL BLOOMING ROSE
  ========================================================= */
  const roseStage = document.getElementById("roseStage");
  const roseViewport = document.getElementById("roseViewport");
  const roseRevealBox = document.getElementById("roseRevealBox");
  let roseBloomed = false;

  function bloomRose() {
    audio.startMusic();
    if (roseBloomed) return;
    roseBloomed = true;

    audio.playChime(1.25);
    roseStage.classList.add("bloomed");
    roseViewport.classList.add("zoomed");

    // Emit golden sparkles & floating petals from the blooming rose
    const rect = roseStage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.36;

    for (let b = 0; b < 5; b++) {
      setTimeout(() => {
        spawnTouchMagic(cx + (Math.random() - 0.5) * 60, cy + (Math.random() - 0.5) * 40);
      }, b * 320);
    }

    setTimeout(() => {
      roseRevealBox.classList.add("visible");
    }, 1800);
  }

  roseStage.addEventListener("click", bloomRose);

  /* =========================================================
     7. SCENE 3: HER PHOTO REVEAL (Particle-to-Photo Heart Morph)
  ========================================================= */
  let morphAnimId = null;

  function isInsideHeart(nx, ny) {
    // Normalized coordinates roughly [-1.25, 1.25], y flipped so heart points down
    const x = nx * 1.22;
    const y = -ny * 1.22 + 0.12;
    const a = x * x + y * y - 1;
    return a * a * a - x * x * y * y * y <= 0;
  }

  function startHeartPhotoMorph() {
    if (morphAnimId) cancelAnimationFrame(morphAnimId);
    const canvas = document.getElementById("portraitCanvas");
    const box = document.getElementById("heartFrameBox");
    const size = Math.max(240, box.clientWidth || 280);
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const source = resolvedMainPhoto || createFallbackPortraitCanvas();

    // Draw source image cropped to square on offscreen canvas
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");

    const sw = source.width;
    const sh = source.height;
    const minSide = Math.min(sw, sh);
    const sx = (sw - minSide) / 2;
    const sy = (sh - minSide) * 0.25; // Favor upper-center for faces
    octx.drawImage(source, sx, sy, minSide, minSide, 0, 0, size, size);
    const imgData = octx.getImageData(0, 0, size, size).data;

    // Sample particles inside the heart silhouette
    const step = 6;
    const targets = [];
    const microChars = ["♥", "I", "L", "O", "V", "E", "Y", "O", "U"];
    let charIdx = 0;

    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const nx = (x / size) * 2 - 1;
        const ny = (y / size) * 2 - 1;
        if (!isInsideHeart(nx, ny)) continue;

        const idx = (y * size + x) * 4;
        targets.push({
          tx: x,
          ty: y,
          x: size / 2 + (Math.random() - 0.5) * size * 1.8,
          y: size / 2 + (Math.random() - 0.5) * size * 1.8,
          r: imgData[idx],
          g: imgData[idx + 1],
          b: imgData[idx + 2],
          char: microChars[charIdx++ % microChars.length]
        });
      }
    }

    const startTime = performance.now();

    function drawMorph(now) {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, size, size);

      // Smoothly blend in crisp real photograph after particles converge (~2.3s)
      const photoAlpha = Math.max(0, Math.min(1, (elapsed - 2.1) / 1.1));

      if (photoAlpha > 0) {
        ctx.save();
        ctx.beginPath();
        for (let y = 0; y < size; y += 3) {
          for (let x = 0; x < size; x += 3) {
            const nx = (x / size) * 2 - 1;
            const ny = (y / size) * 2 - 1;
            if (isInsideHeart(nx, ny)) ctx.rect(x, y, 3, 3);
          }
        }
        ctx.clip();
        ctx.globalAlpha = photoAlpha;
        ctx.drawImage(off, 0, 0);
        ctx.restore();
      }

      // Draw converging "I LOVE YOU" & heart particles
      const particleAlpha = Math.max(0, 1 - photoAlpha * 0.88);
      if (particleAlpha > 0.02) {
        ctx.font = "bold 7px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let i = 0; i < targets.length; i++) {
          const p = targets[i];
          p.x += (p.tx - p.x) * 0.075;
          p.y += (p.ty - p.y) * 0.075;

          ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${particleAlpha})`;
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      if (elapsed < 3.6) {
        morphAnimId = requestAnimationFrame(drawMorph);
      }
    }

    morphAnimId = requestAnimationFrame(drawMorph);
  }

  document.getElementById("replayMorphBtn").onclick = () => {
    audio.playChime(1.15);
    startHeartPhotoMorph();
  };

  /* =========================================================
     8. SCENE 4: ENVELOPE & TYPEWRITER LOVE LETTER
  ========================================================= */
  let typingTimer = null;

  function openLoveLetter() {
    const env = document.getElementById("luxuryEnvelope");
    if (env.classList.contains("opened")) return;
    env.classList.add("opened");
    audio.playChime(1.2);

    setTimeout(() => {
      document.getElementById("envelopeWrapper").classList.add("hidden");
      document.getElementById("letterPaper").classList.remove("hidden");
      startTypewriter(CFG.loveLetter);
    }, 950);
  }

  function startTypewriter(fullText) {
    const target = document.getElementById("typedLetterText");
    const scrollBox = document.getElementById("letterScroll");
    target.textContent = "";
    let index = 0;

    if (typingTimer) clearInterval(typingTimer);
    typingTimer = setInterval(() => {
      target.textContent += fullText.charAt(index);
      index++;
      scrollBox.scrollTop = scrollBox.scrollHeight;
      if (index >= fullText.length) {
        clearInterval(typingTimer);
        typingTimer = null;
      }
    }, 28);
  }

  document.getElementById("openLetterBtn").onclick = openLoveLetter;
  document.getElementById("luxuryEnvelope").onclick = openLoveLetter;
  document.getElementById("skipTypingBtn").onclick = () => {
    if (typingTimer) clearInterval(typingTimer);
    document.getElementById("typedLetterText").textContent = CFG.loveLetter;
  };

  /* =========================================================
     9. SCENE 5: POLAROID GALLERY & FULL-SCREEN LIGHTBOX
  ========================================================= */
  let activeGalleryIndex = 0;

  function buildGallery() {
    const grid = document.getElementById("polaroidGrid");
    const rotations = ["-2.5deg", "2deg", "1.8deg", "-2deg"];

    CFG.galleryPhotos.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "polaroid-card";
      card.style.setProperty("--rot", rotations[idx % rotations.length]);

      const img = document.createElement("img");
      img.alt = item.caption;
      loadImageAsset(item.src, (loaded) => {
        img.src = loaded instanceof HTMLCanvasElement ? loaded.toDataURL() : loaded.src;
      });

      const cap = document.createElement("p");
      cap.className = "polaroid-cap";
      cap.textContent = item.caption;

      card.appendChild(img);
      card.appendChild(cap);
      card.onclick = () => openLightbox(idx);
      grid.appendChild(card);
    });
  }

  function openLightbox(idx) {
    activeGalleryIndex = (idx + CFG.galleryPhotos.length) % CFG.galleryPhotos.length;
    const item = CFG.galleryPhotos[activeGalleryIndex];
    const lbImg = document.getElementById("lightboxImg");

    loadImageAsset(item.src, (loaded) => {
      lbImg.src = loaded instanceof HTMLCanvasElement ? loaded.toDataURL() : loaded.src;
    });

    document.getElementById("lightboxCaption").textContent = item.caption;
    document.getElementById("lightboxDate").textContent = item.date || "";
    document.getElementById("lightbox").classList.remove("hidden");
    audio.playChime(1.1);
  }

  document.getElementById("closeLightboxBtn").onclick = () =>
    document.getElementById("lightbox").classList.add("hidden");
  document.getElementById("prevPhotoBtn").onclick = () => openLightbox(activeGalleryIndex - 1);
  document.getElementById("nextPhotoBtn").onclick = () => openLightbox(activeGalleryIndex + 1);

  /* =========================================================
     10. SCENE 6: "CATCH MY LOVE ❤️" 30-SECOND MINI-GAME
  ========================================================= */
  let gameScore = 0;
  let gameTimeLeft = 30;
  let gameLoopTimer = null;
  let gameSpawnTimer = null;

  function startCatchGame() {
    const arena = document.getElementById("gameArena");
    arena.querySelectorAll(".spawned-heart").forEach((el) => el.remove());

    document.getElementById("gameStartOverlay").classList.add("hidden");
    document.getElementById("gameEndOverlay").classList.add("hidden");

    gameScore = 0;
    gameTimeLeft = 30;
    document.getElementById("gameScore").textContent = "0";
    document.getElementById("gameTimer").textContent = "30";

    const heartTypes = [
      { emoji: "💖", pts: 1, speed: 3.6 },
      { emoji: "❤️", pts: 1, speed: 3.3 },
      { emoji: "💛", pts: 3, speed: 2.6 },
      { emoji: "💝", pts: 5, speed: 2.1 }
    ];

    gameSpawnTimer = setInterval(() => {
      const type = heartTypes[Math.floor(Math.random() * heartTypes.length)];
      const heart = document.createElement("div");
      heart.className = "spawned-heart";
      heart.textContent = type.emoji;
      heart.style.left = `${8 + Math.random() * 78}%`;
      heart.style.bottom = "-40px";
      heart.style.animationDuration = `${type.speed}s`;

      heart.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        gameScore += type.pts;
        document.getElementById("gameScore").textContent = String(gameScore);
        audio.playChime(0.95 + type.pts * 0.12);

        const pop = document.createElement("span");
        pop.className = "pop-points";
        pop.textContent = `+${type.pts}`;
        pop.style.left = heart.style.left;
        pop.style.top = `${heart.offsetTop}px`;
        arena.appendChild(pop);
        setTimeout(() => pop.remove(), 750);

        heart.remove();
      });

      arena.appendChild(heart);
      setTimeout(() => heart.remove(), type.speed * 1000);
    }, 520);

    gameLoopTimer = setInterval(() => {
      gameTimeLeft--;
      document.getElementById("gameTimer").textContent = String(gameTimeLeft);
      if (gameTimeLeft <= 0) endCatchGame();
    }, 1000);
  }

  function endCatchGame() {
    clearInterval(gameLoopTimer);
    clearInterval(gameSpawnTimer);
    document.getElementById("gameArena").querySelectorAll(".spawned-heart").forEach((el) => el.remove());

    document.getElementById("finalGameScore").textContent = String(gameScore);
    const msgEl = document.getElementById("gameResultMsg");

    if (gameScore >= 20) {
      msgEl.textContent = "Congratulations! You just unlocked unlimited hugs and kisses! 💋";
    } else if (gameScore >= 10) {
      msgEl.textContent = "Wow! You caught my heart... but you already own it! ❤️";
    } else {
      msgEl.textContent = "You still own my whole heart! Try again to unlock unlimited hugs? ❤️";
    }

    document.getElementById("gameEndOverlay").classList.remove("hidden");
    audio.playChime(1.35);
  }

  document.getElementById("startGameBtn").onclick = startCatchGame;
  document.getElementById("replayGameBtn").onclick = startCatchGame;

  /* =========================================================
     11. SCENE 7: HOW MUCH DO I LOVE YOU? (INFINITY METER)
  ========================================================= */
  let infTimer = null;

  function startInfinityCounter() {
    if (infTimer) clearInterval(infTimer);
    const counterEl = document.getElementById("loveCounter");
    const statusEl = document.getElementById("calcStatusText");
    const errorBox = document.getElementById("error404Box");

    errorBox.classList.add("hidden");
    statusEl.textContent = "Trying to calculate how much I love you...";
    let val = 100;
    let ticks = 0;

    infTimer = setInterval(() => {
      ticks++;
      val = Math.floor(val * 1.48 + 777);
      counterEl.textContent = `${val.toLocaleString()}%`;

      if (ticks >= 24) {
        clearInterval(infTimer);
        counterEl.textContent = "∞ %";
        statusEl.textContent = "Calculation failed — limit exceeded!";
        errorBox.classList.remove("hidden");
        audio.playChime(1.3);
      }
    }, 110);
  }

  /* =========================================================
     12. SCENE 8: THE LOVE QUIZ
  ========================================================= */
  let quizIndex = 0;

  function renderQuizQuestion(idx) {
    quizIndex = idx;
    const total = CFG.quizQuestions.length;
    const qObj = CFG.quizQuestions[idx];

    document.getElementById("quizProgressBadge").textContent = `Question ${idx + 1} of ${total}`;
    document.getElementById("quizQuestionText").textContent = qObj.question;

    const optionsBox = document.getElementById("quizOptions");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextQuizBtn");

    optionsBox.innerHTML = "";
    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");

    qObj.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt.text;
      btn.onclick = () => {
        optionsBox.querySelectorAll(".quiz-opt-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        feedbackEl.textContent = opt.reaction;
        feedbackEl.classList.remove("hidden");
        nextBtn.classList.remove("hidden");
        nextBtn.textContent = idx + 1 < total ? "Next Question 💕 →" : "See Our Future ✨ →";
        audio.playChime(1.18);
      };
      optionsBox.appendChild(btn);
    });
  }

  document.getElementById("nextQuizBtn").onclick = () => {
    if (quizIndex + 1 < CFG.quizQuestions.length) {
      renderQuizQuestion(quizIndex + 1);
    } else {
      goToScene(9);
    }
  };

  /* =========================================================
     13. SCENE 9: OUR FUTURE TOGETHER TIMELINE
  ========================================================= */
  function buildTimeline() {
    const container = document.getElementById("timelineContainer");
    CFG.futureChapters.forEach((ch) => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      item.innerHTML = `<h4>${ch.icon} ${ch.title}</h4><p>${ch.desc}</p>`;
      container.appendChild(item);
    });
  }

  function animateTimeline() {
    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item) => item.classList.remove("visible"));
    items.forEach((item, idx) => {
      setTimeout(() => item.classList.add("visible"), 220 * (idx + 1));
    });
  }

  /* =========================================================
     14. SCENE 10: FINAL SURPRISE & CLIMAX EXPLOSION
  ========================================================= */
  function startFinaleShow() {
    if (fireworkInterval) clearInterval(fireworkInterval);
    spawnFirework(W * 0.3, H * 0.25);
    setTimeout(() => spawnFirework(W * 0.72, H * 0.28), 350);

    fireworkInterval = setInterval(() => {
      spawnFirework(W * (0.18 + Math.random() * 0.64), H * (0.15 + Math.random() * 0.35));
    }, 1250);
  }

  document.getElementById("loveMeFinalBtn").onclick = () => {
    audio.playChime(1.4);
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        spawnFirework(W * Math.random(), H * (0.15 + Math.random() * 0.5));
        spawnTouchMagic(W * Math.random(), H * Math.random());
      }, i * 160);
    }
    document.getElementById("climaxOverlay").classList.remove("hidden");
  };

  document.getElementById("replayJourneyBtn").onclick = () => {
    document.getElementById("climaxOverlay").classList.add("hidden");
    goToScene(1);
  };

  /* =========================================================
     15. INITIALIZE APPLICATION
  ========================================================= */
  hydrateTextFromConfig();
  buildGallery();
  buildTimeline();

  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loader").classList.add("fade-out");
    }, 700);
  });
})();
