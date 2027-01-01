(function () {
  const HER_NAME = "Princess";

  /* 1. SCENE 4: GOLDEN SCRATCH CARD (4 Romantic New Year Promises) */
  const SCRATCH_PROMISES = [
    `🎁 Secret Promise: 2027 ke har ek din tumhari smile ki wajah sirf main banunga, ${HER_NAME}! ❤️`,
    `🎁 Secret Promise: Chahe kitna bhi busy rahun, tumhare liye waqt aur pyaar kabhi kam nahi hoga! 💖`,
    `🎁 Secret Promise: Har mushkil aur har khushi mein tumhara haath pakad kar saath chalunga, hamesha! 🤝❤️`,
    `🎁 Secret Promise: Is naye saal mein tumhari har chhoti-badi khwahish poori karne ki koshish karunga! ✨`
  ];

  const letterPaper = document.getElementById("letterPaper");
  if (letterPaper) {
    const randomPromise = SCRATCH_PROMISES[Math.floor(Math.random() * SCRATCH_PROMISES.length)];
    const scratchBox = document.createElement("div");
    scratchBox.className = "addon-scratch-box";
    scratchBox.innerHTML = `
      <span>${randomPromise}</span>
      <canvas class="addon-scratch-canvas" id="addonScratchCanvas"></canvas>
    `;
    const actions = letterPaper.querySelector(".letter-actions");
    letterPaper.insertBefore(scratchBox, actions);

    const setupScratch = () => {
      const sc = document.getElementById("addonScratchCanvas");
      if (!sc || sc.dataset.ready) return;
      sc.width = sc.offsetWidth || 300;
      sc.height = sc.offsetHeight || 52;
      if (sc.width === 0) return;
      sc.dataset.ready = "1";

      const ctx = sc.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, sc.width, 0);
      g.addColorStop(0, "#d4a24c");
      g.addColorStop(0.5, "#f5d08a");
      g.addColorStop(1, "#b88228");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, sc.width, sc.height);
      ctx.fillStyle = "#2b0713";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✨ Scratch Gold Layer With Finger ✨", sc.width / 2, sc.height / 2 + 4);

      let down = false;
      const scratch = (e) => {
        const r = sc.getBoundingClientRect();
        const x = (e.clientX || (e.touches && e.touches[0].clientX)) - r.left;
        const y = (e.clientY || (e.touches && e.touches[0].clientY)) - r.top;
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();
      };
      sc.addEventListener("pointerdown", (e) => { down = true; scratch(e); });
      sc.addEventListener("pointermove", (e) => { if (down) scratch(e); });
      window.addEventListener("pointerup", () => { down = false; });
    };

    const openBtn = document.getElementById("openLetterBtn");
    const env = document.getElementById("luxuryEnvelope");
    if (openBtn) openBtn.addEventListener("click", () => setTimeout(setupScratch, 1050));
    if (env) env.addEventListener("click", () => setTimeout(setupScratch, 1050));
  }

  /* 2. SCENE 5: 6 ROMANTIC MOOD PILLS + EXTRA 3D FLIP CARDS */
  const scene5Col = document.querySelector("#scene-5 .center-col");
  const polaroidGrid = document.getElementById("polaroidGrid");
  if (scene5Col && polaroidGrid) {
    const moodRow = document.createElement("div");
    moodRow.className = "addon-mood-row";
    const toast = document.createElement("div");
    toast.className = "addon-mood-toast hidden";

    const moods = [
      {
        label: "Miss Me 🥺",
        msg: `Aankhein band karke ek gehri saans lo ${HER_NAME}... main har pal tumhare dil ke sabse kareeb hoon. Bas ek call karo, main haazir hoon! ❤️`
      },
      {
        label: "Gussa Ho? 😤",
        msg: `Kaan pakad ke sorry meri ${HER_NAME}! Tumhara gussa bhi mujhe pyara lagta hai, par tumhari smile ke bina mera din adhoora hai. Ab maan jao na 😘`
      },
      {
        label: "Low Feel Ho? 🫂",
        msg: `Jab bhi akela ya udaas lage, yaad rakhna koi hai jo tumse beinteha pyaar karta hai. Sab thik ho jayega, main hoon na tumhare saath 💖`
      },
      {
        label: "Can't Sleep 🌙",
        msg: `Phone side mein rakho aur soch lo main tumhare paas baitha hoon, tumhare baalon mein haath pher raha hoon. Sweet dreams meri jaan ✨`
      },
      {
        label: "Overthinking? 💭",
        msg: `Zyada mat socho ${HER_NAME}—tum jaisi ho bilkul perfect ho, aur mera dil sirf aur sirf tumhara hai. Relax karo ❤️`
      },
      {
        label: "Need Hugs 💕",
        msg: `Ek virtual tight hug aur forehead kiss sirf tumhare liye! Tum meri duniya ki sabse special insaan ho 👑💋`
      }
    ];

    moods.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = "addon-mood-pill";
      btn.textContent = m.label;
      btn.onclick = () => {
        toast.textContent = m.msg;
        toast.classList.remove("hidden");
      };
      moodRow.appendChild(btn);
    });

    scene5Col.insertBefore(moodRow, polaroidGrid);
    scene5Col.insertBefore(toast, polaroidGrid);

    // Extra 3D Adore Flip Cards Gallery ke niche
    const flipWrap = document.createElement("div");
    flipWrap.className = "addon-flip-section";
    flipWrap.innerHTML = `<span class="addon-sub-label">✨ Tap Cards Below To Read Why I Adore My Princess ✨</span>`;

    const flipGrid = document.createElement("div");
    flipGrid.className = "addon-flip-grid";

    const adoreCards = [
      { icon: "✨", title: "Your Smile", text: "Ek second mein mera poora mood thik kar deti hai. Duniya ki sabse pyari hasi." },
      { icon: "🎧", title: "Your Voice", text: "Kitna bhi thaka hua din ho, tumhari awaaz sunte hi sukoon mil jaata hai." },
      { icon: "🥺", title: "Your Cute Anger", text: "Jab tum thoda sa gussa hoti ho, tab toh aur bhi zyada cute lagti ho!" },
      { icon: "💖", title: "Your Pure Heart", text: "Jis tarah tum chhoti baaton ka khayal rakhti ho, waisa dil kisi ke paas nahi." }
    ];

    adoreCards.forEach((c) => {
      const card = document.createElement("div");
      card.className = "addon-flip-card";
      card.innerHTML = `
        <div class="addon-flip-inner">
          <div class="addon-flip-front"><span>${c.icon}</span><h4>${c.title}</h4></div>
          <div class="addon-flip-back"><p>${c.text}</p></div>
        </div>`;
      card.onclick = () => card.classList.toggle("flipped");
      flipGrid.appendChild(card);
    });

    flipWrap.appendChild(flipGrid);
    const nextBtn5 = scene5Col.querySelector("[data-next]");
    scene5Col.insertBefore(flipWrap, nextBtn5);
  }

  /* 3. SCENE 7: HEARTBEAT VIBRATION SYNC BUTTON */
  const infCard = document.querySelector("#scene-7 .infinity-card");
  if (infCard) {
    const hbBtn = document.createElement("button");
    hbBtn.className = "addon-heartbeat-btn";
    hbBtn.textContent = "💓 Tap to Feel My Heartbeat For You";
    hbBtn.onclick = () => {
      if (navigator.vibrate) navigator.vibrate([60, 100, 60, 250, 60, 100, 60]);
      hbBtn.textContent = "💓 Lub-Dub... Synced With My Princess! ❤️";
      setTimeout(() => {
        hbBtn.textContent = "💓 Tap to Feel My Heartbeat For You";
      }, 2500);
    };
    infCard.insertBefore(hbBtn, infCard.firstChild);
  }

  /* 4. SCENE 9: TAP-TO-REDEEM VIP LOVE COUPONS */
  const scene9Col = document.querySelector("#scene-9 .center-col");
  const tlScroll = document.querySelector("#scene-9 .timeline-scroll");
  if (scene9Col && tlScroll) {
    const cpGrid = document.createElement("div");
    cpGrid.className = "addon-coupons-grid";
    const coupons = [
      { icon: "🫂", title: "Unlimited Hugs", note: "Tap to redeem anytime" },
      { icon: "🍫", title: "Favourite Treat", note: "My treat, zero excuses" },
      { icon: "🚗", title: "Long Drive", note: "Your playlist, your rules" },
      { icon: "🎬", title: "Movie Night", note: "100% your movie choice" }
    ];
    coupons.forEach((c) => {
      const card = document.createElement("div");
      card.className = "addon-coupon";
      card.innerHTML = `<div>${c.icon}</div><h5>${c.title}</h5><small>${c.note}</small>`;
      card.onclick = () => {
        card.classList.add("redeemed");
        card.querySelector("small").textContent = "✅ REDEEMED FOR MY PRINCESS";
      };
      cpGrid.appendChild(card);
    });
    scene9Col.insertBefore(cpGrid, tlScroll);
  }

  /* 5. SCENE 10: RELEASE A WISH LANTERN + VIRAL WEB TOUCH EFFECT */
  const finaleLayout = document.querySelector("#scene-10 .finale-layout");
  const fxCanvas = document.getElementById("fxCanvas");
  const lanterns = [];
  const webs = [];

  if (finaleLayout) {
    const lanternBtn = document.createElement("button");
    lanternBtn.className = "btn-ghost small";
    lanternBtn.textContent = "🏮 Release a New Year Wish Lantern";
    lanternBtn.onclick = () => {
      for (let i = 0; i < 3; i++) {
        lanterns.push({
          x: window.innerWidth * (0.2 + Math.random() * 0.6),
          y: window.innerHeight + 25 + i * 35,
          vy: -1.5 - Math.random() * 0.6,
          phase: Math.random() * 6.28
        });
      }
    };
    const lastBox = finaleLayout.querySelector(".one-last-thing");
    if (lastBox) finaleLayout.insertBefore(lanternBtn, lastBox);
  }

  window.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary) return;
    const spokes = 7, rings = 2, nodes = [];
    for (let r = 1; r <= rings; r++) {
      for (let s = 0; s < spokes; s++) {
        nodes.push({ a: (s / spokes) * Math.PI * 2 + (r % 2) * 0.25, f: r / rings });
      }
    }
    webs.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 110, alpha: 0.9, spokes, rings, nodes });
  });

  if (fxCanvas) {
    const fctx = fxCanvas.getContext("2d");
    function drawAddonFx(now) {
      for (let i = webs.length - 1; i >= 0; i--) {
        const w = webs[i];
        w.r += (w.maxR - w.r) * 0.14;
        w.alpha -= 0.028;
        if (w.alpha <= 0) { webs.splice(i, 1); continue; }
        fctx.save();
        fctx.strokeStyle = `rgba(245, 208, 138, ${w.alpha * 0.7})`;
        fctx.lineWidth = 1;
        const pts = w.nodes.map((n) => ({ x: w.x + Math.cos(n.a) * w.r * n.f, y: w.y + Math.sin(n.a) * w.r * n.f }));
        for (let s = 0; s < w.spokes; s++) {
          fctx.beginPath();
          fctx.moveTo(w.x, w.y);
          for (let r = 0; r < w.rings; r++) fctx.lineTo(pts[r * w.spokes + s].x, pts[r * w.spokes + s].y);
          fctx.stroke();
        }
        for (let r = 0; r < w.rings; r++) {
          fctx.beginPath();
          for (let s = 0; s <= w.spokes; s++) {
            const pt = pts[r * w.spokes + (s % w.spokes)];
            s === 0 ? fctx.moveTo(pt.x, pt.y) : fctx.lineTo(pt.x, pt.y);
          }
          fctx.stroke();
        }
        fctx.restore();
      }

      for (let i = lanterns.length - 1; i >= 0; i--) {
        const l = lanterns[i];
        l.y += l.vy;
        l.x += Math.sin(now * 0.002 + l.phase) * 0.7;
        if (l.y < -50) { lanterns.splice(i, 1); continue; }
        fctx.save();
        const grad = fctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, 24);
        grad.addColorStop(0, "#fff8d6");
        grad.addColorStop(0.5, "#ff9e2c");
        grad.addColorStop(1, "rgba(255, 60, 0, 0)");
        fctx.fillStyle = grad;
        fctx.beginPath();
        fctx.arc(l.x, l.y, 24, 0, Math.PI * 2);
        fctx.fill();
        fctx.font = "20px serif";
        fctx.textAlign = "center";
        fctx.fillText("🏮", l.x, l.y + 7);
        fctx.restore();
      }
      requestAnimationFrame(drawAddonFx);
    }
    requestAnimationFrame(drawAddonFx);
  }
})();
