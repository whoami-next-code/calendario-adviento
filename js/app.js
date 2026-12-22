(() => {
  const STORE = "milagros-rosario-advent";
  const PRIZE_STORE = "milagros-rosario-advent-prizes";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const welcome = document.getElementById("welcome");
  const stage = document.getElementById("stage");
  const quilt = document.getElementById("quilt");
  const welcomeQuilt = document.getElementById("welcomeQuilt");
  const enterBtn = document.getElementById("enterBtn");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const progressNote = document.getElementById("progressNote");
  const nextPatch = document.getElementById("nextPatch");
  const prizeTally = document.getElementById("prizeTally");
  const completeBanner = document.getElementById("completeBanner");
  const veil = document.getElementById("veil");
  const surpriseEl = document.getElementById("surprise");
  const surpriseDay = document.getElementById("surpriseDay");
  const surpriseTitle = document.getElementById("surpriseTitle");
  const surpriseBody = document.getElementById("surpriseBody");
  const surpriseArt = document.getElementById("surpriseArt");
  const closeSurprise = document.getElementById("closeSurprise");
  const finale = document.getElementById("finale");
  const gift = document.getElementById("gift");
  const closeFinale = document.getElementById("closeFinale");
  const revisit = document.getElementById("revisit");
  const revisitBtn = document.getElementById("revisitBtn");
  const revisitList = document.getElementById("revisitList");
  const closeRevisit = document.getElementById("closeRevisit");

  const arts = {
    bow: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 40c-10-16-28-10-22 4 8 4 16 2 22-4 6 6 14 8 22 4 6-14-12-20-22-4Z" fill="#E8B8C4"/><path d="M44 40v30" stroke="#A93650" stroke-width="3"/><circle cx="44" cy="40" r="5" fill="#A93650"/></svg>`,
    snow: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 12v64M18 28l52 32M18 60l52-32" stroke="#526B5B" stroke-width="2.4"/><circle cx="44" cy="44" r="4" fill="#D6B477"/></svg>`,
    thread: `<svg viewBox="0 0 88 88" fill="none"><path d="M16 60c16-28 40-28 56 0" stroke="#A93650" stroke-width="2.4" stroke-dasharray="4 4"/><circle cx="20" cy="58" r="4" fill="#D6B477"/></svg>`,
    cocoa: `<svg viewBox="0 0 88 88" fill="none"><rect x="22" y="30" width="36" height="34" fill="#A93650"/><path d="M58 38h8a8 8 0 0 1 0 16h-8" stroke="#A93650" stroke-width="3"/><path d="M30 24c2-6 8-6 8 0M42 22c2-6 8-6 8 0" stroke="#D6B477" stroke-width="2"/></svg>`,
    cake: `<svg viewBox="0 0 88 88" fill="none"><rect x="20" y="50" width="48" height="16" fill="#7d2740"/><rect x="20" y="38" width="48" height="12" fill="#A93650"/><path d="M20 38c8 8 16-2 24 4s16-6 24 0v-8H20v4Z" fill="#F5DDE3"/><circle cx="44" cy="30" r="5" fill="#A93650"/><rect x="22" y="66" width="44" height="4" fill="#D6B477"/></svg>`,
    light: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 18c10 0 16 8 16 18 0 12-16 22-16 22S28 48 28 36c0-10 6-18 16-18Z" fill="#D6B477"/><rect x="38" y="58" width="12" height="10" fill="#A93650"/></svg>`,
    calendar: `<svg viewBox="0 0 88 88" fill="none"><rect x="18" y="22" width="52" height="46" fill="#F5DDE3"/><path d="M18 34h52" stroke="#A93650" stroke-width="3"/><rect x="28" y="42" width="10" height="10" fill="#526B5B"/><rect x="42" y="42" width="10" height="10" fill="#E8B8C4"/></svg>`,
    letter: `<svg viewBox="0 0 88 88" fill="none"><rect x="16" y="26" width="56" height="38" fill="#FFF8F0" stroke="#A93650" stroke-width="2"/><path d="M16 26l28 20 28-20" stroke="#A93650" stroke-width="2"/></svg>`,
    star: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 14l7 18h19L55 44l6 19-17-11-17 11 6-19-15-12h19Z" fill="#D6B477"/></svg>`,
    pine: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 14 62 40H26L44 14Z" fill="#526B5B"/><path d="M44 30 66 58H22L44 30Z" fill="#3b4e41"/><rect x="40" y="58" width="8" height="14" fill="#A93650"/></svg>`,
    heart: `<svg viewBox="0 0 88 88" fill="none"><path d="M44 70S18 54 18 36c0-10 8-16 16-16 6 0 10 4 10 4s4-4 10-4c8 0 16 6 16 16 0 18-26 34-26 34Z" fill="#A93650"/></svg>`,
    gift: `<svg viewBox="0 0 88 88" fill="none"><rect x="20" y="36" width="48" height="34" fill="#A93650"/><rect x="16" y="28" width="56" height="12" fill="#7d2740"/><rect x="40" y="28" width="8" height="42" fill="#D6B477"/></svg>`
  };

  let opened = load();
  let prizes = loadPrizes();
  let activeDay = null;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE) || "[]");
      return Array.isArray(raw) ? raw.filter((n) => n >= 1 && n <= 24) : [];
    } catch {
      return [];
    }
  }

  function save() {
    localStorage.setItem(STORE, JSON.stringify(opened));
  }

  function loadPrizes() {
    try {
      const raw = JSON.parse(localStorage.getItem(PRIZE_STORE) || "[]");
      return Array.isArray(raw) ? raw.filter((n) => n >= 1 && n <= 24) : [];
    } catch {
      return [];
    }
  }

  function savePrizes() {
    localStorage.setItem(PRIZE_STORE, JSON.stringify(prizes));
  }

  function surpriseByDay(day) {
    return window.SURPRISES.find((item) => item.day === day);
  }

  function paintWelcomeQuilt() {
    const fabrics = ["rose", "pine", "pastel", "cherry", "gold", "cream", "stripe", "pine-stripe", "rose", "pastel", "gold", "cream"];
    welcomeQuilt.innerHTML = fabrics.map((fabric) => `<span data-fabric="${fabric}"></span>`).join("");
  }

  function buildQuilt() {
    quilt.innerHTML = "";
    window.PATCH_LAYOUT.forEach((layout) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "patch" + (layout.finale ? " is-finale" : "");
      btn.dataset.day = String(layout.day);
      btn.dataset.fabric = layout.fabric;
      btn.dataset.lining = layout.lining || "rose";
      if (layout.wide) btn.dataset.wide = "1";
      if (layout.tall) btn.dataset.tall = "1";
      btn.style.gridColumn = layout.c;
      btn.style.gridRow = layout.r;
      btn.setAttribute("aria-label", `Abrir retazo ${layout.day}`);
      btn.innerHTML = `
        <span class="patch-lining"></span>
        <span class="patch-face"><span class="patch-num">${layout.day}</span><span class="cloth-label">retazo ${layout.day}</span></span>
        ${layout.bow ? `<svg class="patch-bow" viewBox="0 0 18 12" aria-hidden="true"><path d="M9 6C5 1 1 3 3 7c2 1 4 0 6-1 2 1 4 2 6 1 2-4-2-6-6-1Z" fill="#A93650"/></svg>` : ""}
        ${layout.star ? `<svg class="patch-star" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0.6 7.4 4h3.6L8.2 6.3 9.3 10 6 8.1 2.7 10 3.8 6.3 1 4h3.6Z" fill="#D6B477"/></svg>` : ""}
      `;
      if (opened.includes(layout.day)) btn.classList.add("is-open");
      btn.addEventListener("click", () => openDay(layout.day, btn));
      quilt.appendChild(btn);
    });
  }

  function progressCopy(count) {
    if (count === 0) return "La colcha espera el primer retazo.";
    if (count < 8) return "Empiezan a verse los hilos. Cada retazo guarda su propio tiempo.";
    if (count < 16) return "La costura ya tiene calor. Sigue abriendo sin prisa.";
    if (count < 24) return "Casi toda la colcha está abierta. Queda poco para completarla.";
    return "Los 24 retazos están abiertos.";
  }

  function updateProgress() {
    const count = opened.length;
    progressCount.textContent = `${count} de 24 sorpresas descubiertas`;
    progressFill.style.width = `${(count / 24) * 100}%`;
    progressBar.setAttribute("aria-valuenow", String(count));
    progressNote.textContent = progressCopy(count);
    const next = [...Array(24)].map((_, i) => i + 1).find((day) => !opened.includes(day));
    nextPatch.textContent = next ? `Siguiente retazo: ${next}` : "No queda ningún retazo por abrir";
    const prizeDays = window.SURPRISES.filter((item) => item.kind === "prize").map((item) => item.day);
    const found = prizeDays.filter((day) => opened.includes(day)).length;
    const redeemed = prizes.length;
    prizeTally.textContent = found
      ? `${found} premio${found === 1 ? "" : "s"} encontrado${found === 1 ? "" : "s"} · ${redeemed} canjeado${redeemed === 1 ? "" : "s"}`
      : "0 premios encontrados";
    completeBanner.classList.toggle("is-hidden", count < 24);
    if (count === 24) burst(window.innerWidth / 2, 120, 28);
  }

  function burst(x, y, amount) {
    if (reduceMotion) return;
    for (let i = 0; i < amount; i += 1) {
      const bit = document.createElement("span");
      bit.className = "burst";
      bit.style.left = `${x}px`;
      bit.style.top = `${y}px`;
      bit.style.background = i % 3 === 0 ? "#A93650" : i % 3 === 1 ? "#D6B477" : "#E8B8C4";
      document.body.appendChild(bit);
      const dx = (Math.random() - 0.5) * 180;
      const dy = Math.random() * -140 - 20;
      bit.animate(
        [
          { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy + 160}px) rotate(140deg)`, opacity: 0 }
        ],
        { duration: 900 + Math.random() * 400, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      ).onfinish = () => bit.remove();
    }
  }

  function showLayer(el) {
    veil.hidden = false;
    veil.classList.remove("is-hidden");
    el.hidden = false;
    el.classList.remove("is-hidden");
    document.body.classList.add("is-dim");
  }

  function hideLayers() {
    [surpriseEl, finale, revisit].forEach((el) => {
      el.hidden = true;
      el.classList.add("is-hidden");
    });
    veil.hidden = true;
    veil.classList.add("is-hidden");
    document.body.classList.remove("is-dim");
    document.querySelectorAll(".patch.is-active").forEach((el) => el.classList.remove("is-active"));
    activeDay = null;
  }

  function renderSurprise(item) {
    surpriseDay.textContent = `Retazo ${item.day}`;
    surpriseTitle.textContent = item.title;
    surpriseArt.innerHTML = arts[item.art] || arts.star;
    surpriseBody.innerHTML = "";

    if (item.kind === "poem") {
      const p = document.createElement("p");
      p.className = "poem";
      p.innerHTML = item.message.replace(/\n/g, "<br>");
      surpriseBody.appendChild(p);
    } else if (item.kind === "progressive") {
      const wrap = document.createElement("p");
      wrap.className = "progressive";
      item.message.split(" ").forEach((word, index) => {
        const span = document.createElement("span");
        span.textContent = `${word} `;
        wrap.appendChild(span);
        window.setTimeout(() => span.classList.add("is-on"), reduceMotion ? 0 : 90 * index);
      });
      surpriseBody.appendChild(wrap);
    } else if (item.kind === "letter") {
      const letter = document.createElement("div");
      letter.className = "letter";
      letter.tabIndex = 0;
      letter.setAttribute("role", "button");
      letter.innerHTML = `<p>${item.message}</p>`;
      const unfold = () => letter.classList.add("is-open");
      letter.addEventListener("click", unfold);
      letter.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          unfold();
        }
      });
      surpriseBody.appendChild(letter);
    } else if (item.kind === "riddle") {
      surpriseBody.innerHTML = `<p>${item.message}</p>`;
      const reveal = document.createElement("button");
      reveal.type = "button";
      reveal.className = "cloth-btn cloth-btn-quiet";
      reveal.textContent = "Mostrar la respuesta";
      const answer = document.createElement("p");
      answer.className = "riddle-answer is-hidden";
      answer.textContent = item.answer;
      reveal.addEventListener("click", () => {
        answer.classList.remove("is-hidden");
        reveal.disabled = true;
      });
      surpriseBody.append(reveal, answer);
    } else if (item.kind === "quiz") {
      let score = 0;
      let answered = 0;
      item.questions.forEach((question) => {
        const block = document.createElement("div");
        block.innerHTML = `<p>${question.q}</p>`;
        const feedback = document.createElement("p");
        feedback.className = "quiz-feedback";
        question.options.forEach((option, index) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cloth-btn cloth-btn-quiet";
          btn.textContent = option;
          btn.addEventListener("click", () => {
            if (btn.dataset.done) return;
            block.querySelectorAll("button").forEach((other) => {
              other.dataset.done = "1";
            });
            answered += 1;
            if (index === question.a) {
              score += 1;
              feedback.textContent = "Sí, esa es.";
            } else {
              feedback.textContent = `Casi. La respuesta era: ${question.options[question.a]}.`;
            }
            if (answered === item.questions.length) {
              const total = document.createElement("p");
              total.textContent = `Llevas ${score} de ${item.questions.length} aciertos.`;
              surpriseBody.appendChild(total);
            }
          });
          block.appendChild(btn);
        });
        block.appendChild(feedback);
        surpriseBody.appendChild(block);
      });
    } else if (item.kind === "gallery") {
      const gallery = document.createElement("div");
      gallery.className = "gallery";
      item.slides.forEach((slide) => {
        const fig = document.createElement("figure");
        fig.innerHTML = `${arts[slide.art]}<figcaption>${slide.caption}</figcaption>`;
        gallery.appendChild(fig);
      });
      surpriseBody.appendChild(gallery);
    } else if (item.kind === "stars") {
      const stars = document.createElement("div");
      stars.className = "stars";
      const msg = document.createElement("p");
      msg.className = "star-msg";
      msg.textContent = "Pulsa una estrella.";
      item.stars.forEach((text, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "star-btn";
        btn.setAttribute("aria-label", `Estrella ${index + 1}`);
        btn.addEventListener("click", () => {
          msg.textContent = text;
        });
        stars.appendChild(btn);
      });
      surpriseBody.append(stars, msg);
    } else if (item.kind === "gift") {
      const box = document.createElement("div");
      box.className = "gift-mini";
      box.tabIndex = 0;
      box.setAttribute("role", "button");
      box.setAttribute("aria-label", "Abrir el regalo");
      box.innerHTML = `<span class="lid"></span><span class="box"></span><span class="ribbon"></span>`;
      const note = document.createElement("p");
      note.textContent = item.message;
      const openGift = () => {
        box.classList.add("is-open");
        burst(window.innerWidth / 2, window.innerHeight / 2, 16);
      };
      box.addEventListener("click", openGift);
      box.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openGift();
        }
      });
      surpriseBody.append(box, note);
    } else if (item.kind === "coupon" || item.kind === "prize") {
      const coupon = document.createElement("div");
      coupon.className = item.kind === "prize" ? "coupon prize" : "coupon";
      if (item.prize) {
        const name = document.createElement("p");
        name.className = "prize-name";
        name.textContent = item.prize;
        coupon.appendChild(name);
      }
      const copy = document.createElement("p");
      copy.textContent = item.message;
      coupon.appendChild(copy);
      if (item.kind === "prize") {
        const redeem = document.createElement("button");
        redeem.type = "button";
        const already = prizes.includes(item.day);
        redeem.className = already ? "cloth-btn cloth-btn-quiet" : "cloth-btn cloth-btn-primary";
        redeem.textContent = already ? "Premio canjeado" : "Canjear este premio";
        redeem.disabled = already;
        redeem.addEventListener("click", () => {
          if (prizes.includes(item.day)) return;
          prizes.push(item.day);
          prizes.sort((a, b) => a - b);
          savePrizes();
          updateProgress();
          redeem.className = "cloth-btn cloth-btn-quiet";
          redeem.textContent = "Premio canjeado";
          redeem.disabled = true;
          burst(window.innerWidth / 2, window.innerHeight / 2, 18);
        });
        coupon.appendChild(redeem);
      }
      surpriseBody.appendChild(coupon);
    } else if (item.kind === "challenge") {
      surpriseBody.innerHTML = `<p>${item.message}</p>`;
      const done = document.createElement("button");
      done.type = "button";
      done.className = "cloth-btn cloth-btn-quiet challenge-done";
      done.textContent = "Ya lo hice";
      done.addEventListener("click", () => {
        done.textContent = "Retazo cumplido";
        done.disabled = true;
      });
      surpriseBody.appendChild(done);
    } else {
      surpriseBody.innerHTML = `<p>${item.message}</p>`;
    }
  }

  function openFinale() {
    showLayer(finale);
    gift.classList.remove("is-open");
    window.setTimeout(() => gift.classList.add("is-open"), reduceMotion ? 0 : 420);
    burst(window.innerWidth / 2, window.innerHeight / 3, 36);
  }

  function openDay(day, patch) {
    const item = surpriseByDay(day);
    if (!item) return;
    activeDay = day;
    patch.classList.add("is-active");
    const firstOpen = !opened.includes(day);
    const reveal = () => {
      if (firstOpen) {
        opened.push(day);
        opened.sort((a, b) => a - b);
        save();
        updateProgress();
      }
      patch.classList.add("is-open");
      const rect = patch.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, item.kind === "finale" ? 24 : 12);
      if (item.kind === "finale") openFinale();
      else {
        renderSurprise(item);
        closeSurprise.classList.toggle("cloth-btn-quiet", item.kind === "prize");
        closeSurprise.classList.toggle("cloth-btn-primary", item.kind !== "prize");
        showLayer(surpriseEl);
        closeSurprise.focus();
      }
    };
    if (reduceMotion) reveal();
    else window.setTimeout(reveal, 280);
    patch.classList.add("is-opening");
  }

  function enter() {
    welcome.classList.add("is-hidden");
    stage.classList.remove("is-hidden");
    document.getElementById("quilt").focus?.();
    stage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  function openRevisit() {
    revisitList.innerHTML = "";
    if (!opened.length) {
      revisitList.innerHTML = "<p>Todavía no hay retazos abiertos.</p>";
    } else {
      opened.forEach((day) => {
        const item = surpriseByDay(day);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cloth-btn cloth-btn-quiet";
        btn.textContent = item.kind === "prize" ? `${day} · Premio: ${item.prize}` : `${day} · ${item.title}`;
        btn.addEventListener("click", () => {
          hideLayers();
          const patch = quilt.querySelector(`[data-day="${day}"]`);
          openDay(day, patch);
        });
        revisitList.appendChild(btn);
      });
    }
    showLayer(revisit);
  }

  enterBtn.addEventListener("click", enter);
  closeSurprise.addEventListener("click", hideLayers);
  closeFinale.addEventListener("click", hideLayers);
  closeRevisit.addEventListener("click", hideLayers);
  revisitBtn.addEventListener("click", openRevisit);
  veil.addEventListener("click", hideLayers);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideLayers();
  });

  if (localStorage.getItem(`${STORE}-entered`) === "1") {
    welcome.classList.add("is-hidden");
    stage.classList.remove("is-hidden");
  }
  enterBtn.addEventListener("click", () => localStorage.setItem(`${STORE}-entered`, "1"));

  paintWelcomeQuilt();
  buildQuilt();
  updateProgress();
})();
