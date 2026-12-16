/* Cloud Computing — سلوك مشترك لكل الصفحات */
(function () {
  const PAGES = [
    { href: "index.html", label: "الرئيسية", key: "home" },
    { href: "lec1-2.html", label: "المحاضرة \u20661+2\u2069", key: "l1" },
    { href: "lec3.html", label: "المحاضرة 3", key: "l3" },
    { href: "lec4.html", label: "المحاضرة 4", key: "l4" },
    { href: "questions.html", label: "الأسئلة المقالية", key: "q" },
    { href: "flashcards.html", label: "البطاقات", key: "f" },
    { href: "cheatsheet.html", label: "ورقة المراجعة", key: "cs" },
    { href: "exams.html", label: "نماذج الاختبار", key: "ex" },
    { href: "claude-exam/index.html", label: "بنك 90 سؤالًا", key: "bank" },
  ];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cc:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("cc:" + k, JSON.stringify(v)); } catch {} },
  };
  window.ccStore = store;

  // ---- Theme & font size (apply early) ----
  const root = document.documentElement;
  root.dataset.theme = store.get("theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.style.setProperty("--fs", store.get("fs", 17.5) + "px");

  document.addEventListener("DOMContentLoaded", () => {
    const pageKey = document.body.dataset.page || "home";

    // ---- Header ----
    const header = document.querySelector("header[data-nav]");
    if (header) {
      header.className = "site-header";
      const links = PAGES.map(p => `<a href="${p.href}" class="${p.key === pageKey ? "active" : ""}">${p.label}</a>`).join("");
      const hasCloze = document.querySelector(".c");
      header.innerHTML = `
        <div class="bar">
          <a class="brand" href="index.html"><span class="logo">☁</span><span>مذاكرة <span class="en plain">Cloud Computing</span></span></a>
          <nav class="nav" aria-label="التنقل">${links}</nav>
          <div class="tools">
            ${hasCloze ? '<button class="icon-btn" id="quizBtn" aria-pressed="false" title="وضع الاختبار: يخفي الكلمات المفتاحية (اختصار Q)">🧠 اختبرني</button>' : ""}
            <button class="icon-btn" id="fsDown" title="تصغير الخط">ا-</button>
            <button class="icon-btn" id="fsUp" title="تكبير الخط">ا+</button>
            <button class="icon-btn" id="themeBtn" title="الوضع الليلي">◐</button>
          </div>
        </div>
        <div class="progress-bar" id="readProgress"></div>`;
    }

    // ---- Tools ----
    const themeBtn = document.getElementById("themeBtn");
    themeBtn && themeBtn.addEventListener("click", () => {
      const t = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = t; store.set("theme", t);
    });
    const setFs = d => {
      const v = Math.min(22, Math.max(14.5, store.get("fs", 17.5) + d));
      store.set("fs", v); root.style.setProperty("--fs", v + "px");
    };
    document.getElementById("fsUp")?.addEventListener("click", () => setFs(1));
    document.getElementById("fsDown")?.addEventListener("click", () => setFs(-1));

    // ---- Quiz / cloze mode ----
    const quizBtn = document.getElementById("quizBtn");
    if (quizBtn) {
      const banner = document.createElement("div");
      banner.className = "quiz-banner";
      banner.textContent = "وضع الاختبار مفعّل: تذكّر الكلمة المخفية ثم انقر عليها لتكشفها";
      document.body.appendChild(banner);
      const toggleQuiz = () => {
        const on = document.body.classList.toggle("quiz");
        quizBtn.setAttribute("aria-pressed", on);
        document.querySelectorAll(".c.shown").forEach(e => e.classList.remove("shown"));
      };
      quizBtn.addEventListener("click", toggleQuiz);
      document.addEventListener("keydown", e => {
        if ((e.key === "q" || e.key === "Q" || e.key === "ض") && !/input|textarea/i.test(e.target.tagName)) toggleQuiz();
      });
      document.addEventListener("click", e => {
        const c = e.target.closest(".c");
        if (c && document.body.classList.contains("quiz")) c.classList.toggle("shown");
      });
    }

    // ---- Sections: numbering, done buttons, TOC ----
    const secs = [...document.querySelectorAll("section.sec[id]")];
    const toc = document.querySelector(".toc");
    const doneKey = "done:" + pageKey;
    const done = new Set(store.get(doneKey, []));
    const tocLinks = {};
    if (toc && secs.length) {
      const ol = document.createElement("ol");
      secs.forEach(s => {
        const h2 = s.querySelector("h2");
        const title = h2.dataset.short || h2.childNodes[0]?.textContent?.trim() || h2.textContent.trim();
        const li = document.createElement("li");
        li.innerHTML = `<a href="#${s.id}">${title}</a>`;
        ol.appendChild(li);
        tocLinks[s.id] = li.firstChild;
      });
      toc.innerHTML = "<h4>محتويات الصفحة</h4>";
      toc.appendChild(ol);
    }
    secs.forEach((s, i) => {
      const h2 = s.querySelector("h2");
      if (!h2) return;
      if (!h2.querySelector(".num")) {
        const n = document.createElement("span"); n.className = "num"; n.textContent = i + 1; h2.prepend(n);
      }
      const tools = document.createElement("span"); tools.className = "sec-tools";
      if (s.dataset.slides) tools.innerHTML = `<span class="slide-ref">slides ${s.dataset.slides}</span>`;
      const b = document.createElement("button"); b.className = "done-btn"; b.type = "button";
      const paint = () => {
        const on = done.has(s.id);
        b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ فهمته" : "علّمه كمفهوم";
        tocLinks[s.id]?.classList.toggle("done", on);
      };
      b.addEventListener("click", () => { done.has(s.id) ? done.delete(s.id) : done.add(s.id); store.set(doneKey, [...done]); paint(); updateProgress(); });
      tools.appendChild(b); h2.appendChild(tools); paint();
    });
    function updateProgress() {
      const fill = document.querySelector(".hero-progress .fill");
      const txt = document.querySelector(".hero-progress .txt");
      if (!secs.length) return;
      const pct = Math.round((secs.filter(s => done.has(s.id)).length / secs.length) * 100);
      store.set("pct:" + pageKey, pct);
      if (fill) fill.style.width = pct + "%";
      if (txt) txt.textContent = `أنجزت ${pct}% من هذه المحاضرة`;
    }
    updateProgress();

    // ---- Scroll spy & reading progress ----
    const bar = document.getElementById("readProgress");
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
      let cur = null;
      for (const s of secs) if (s.getBoundingClientRect().top < 140) cur = s.id;
      Object.entries(tocLinks).forEach(([id, a]) => a.classList.toggle("current", id === cur));
    };
    document.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // ---- Home progress bars ----
    document.querySelectorAll("[data-pct]").forEach(el => {
      const v = store.get("pct:" + el.dataset.pct, 0);
      const i = el.querySelector("i"); if (i) i.style.width = v + "%";
      const t = el.parentElement.querySelector(".pct-txt"); if (t) t.textContent = v + "%";
    });
  });
})();
