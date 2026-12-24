const COMPLETED_KEY = "madar_completed_lessons_v1";
const NOTES_PREFIX = "madar_lesson_note_";
const VIDEOS_PREFIX = "madar_lesson_video_";

export const COURSE_LESSONS = [
  {
    id: "html-1",
    track: "HTML",
    title: "HTML 1: الهيكل الدلالي والنماذج",
    summary: "تقسيم الصفحة بـ header و main و section و footer وبناء نماذج واضحة.",
    videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU",
    explanation: [
      "الوسوم الدلالية بتدي معنى واضح لهيكل الصفحة وتساعد محركات البحث وقارئات الشاشة.",
      "اربط كل حقل بـ label مناسب واستخدم required ونوع الإدخال الصحيح."
    ],
    bullets: [
      "استخدم <main> مرة واحدة للمحتوى الأساسي.",
      "أضف alt للصور لتحسين إمكانية الوصول.",
      "استخدم أنواع email و tel و url في النماذج."
    ],
    code: `<main>\n  <section>\n    <h2>أهلاً في مدار</h2>\n    <p>هيكل دلالي واضح.</p>\n  </section>\n</main>`,
    starterHtml: `<div class="box">\n  <h2>تجربة HTML</h2>\n  <p>عدّل الكود واضغط تشغيل الكود.</p>\n  <button id="btn">جرّبني</button>\n</div>`,
    starterCss: `body { font-family: sans-serif; padding: 24px; background: #070b14; color: #f1f5f9; }\n.box { padding: 20px; border-radius: 14px; background: #0e1626; border: 1px solid #00e5ff; }\nbutton { padding: 10px 16px; border: 0; border-radius: 8px; background: #00e5ff; color: #04101a; font-weight: 700; cursor: pointer; }`,
    starterJs: `console.log("HTML-1 ready");\ndocument.getElementById("btn")?.addEventListener("click", () => console.log("Button clicked!"));`,
    questions: [
      { q: "أي وسم يمثل المحتوى الرئيسي للصفحة؟", options: ["<main>", "<aside>", "<hr>"], answer: 0 },
      { q: "أي خاصية تمنع إرسال حقل فارغ؟", options: ["required", "loop", "poster"], answer: 0 },
      { q: "ما فائدة alt في img؟", options: ["إمكانية الوصول و SEO", "تغيير الخط", "حذف الصورة"], answer: 0 }
    ]
  },
  {
    id: "css-1",
    track: "CSS",
    title: "CSS 1: Flexbox و Grid والمتغيرات",
    summary: "تنسيق حديث بـ Custom Properties و gap وتوزيع متجاوب.",
    videoUrl: "https://www.youtube.com/embed/1Rs2ND1ryYc",
    explanation: [
      "عرّف ألوان المشروع في :root لتوحيد الهوية وتسهيل التعديل.",
      "استخدم Grid للشبكات ثنائية الأبعاد وFlexbox للمحاذاة."
    ],
    bullets: [
      "فضّل gap بدل الهوامش العشوائية.",
      "استخدم auto-fit مع minmax() للشبكات المتجاوبة.",
      "استخدم clamp() للخطوط المرنة."
    ],
    code: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }`,
    starterHtml: `<div class="grid">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card">Card 3</div>\n</div>`,
    starterCss: `:root { --accent: #7c3aed; }\nbody { font-family: sans-serif; padding: 24px; background: #070b14; color: #f1f5f9; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }\n.card { padding: 22px; border-radius: 12px; background: #152036; border: 1px solid var(--accent); text-align: center; font-weight: 700; }`,
    starterJs: `console.log("CSS-1 grid loaded");`,
    questions: [
      { q: "أين تُعرّف متغيرات CSS العامة غالباً؟", options: [":root", "<footer>", "<meta>"], answer: 0 },
      { q: "أي خاصية تضبط المسافة في CSS Grid؟", options: ["gap", "z-index", "alt"], answer: 0 },
      { q: "أي خاصية تعطي حركة سلسة على GPU؟", options: ["transform", "top/left", "border-width"], answer: 0 }
    ]
  },
  {
    id: "js-1",
    track: "JS",
    title: "JS 1: DOM والأحداث والوحدات",
    summary: "التحكم في العناصر، معالجة الأحداث، وتقسيم الكود لـ ES Modules.",
    videoUrl: "https://www.youtube.com/embed/W6NZfCO5SIk",
    explanation: [
      "استخدم const افتراضياً و let عند الحاجة لتغيير القيمة.",
      "استخدم addEventListener و e.preventDefault() عند إرسال النماذج."
    ],
    bullets: [
      "حدّث النصوص بأمان عبر textContent.",
      "قسّم المنطق لملفات modules واضحة.",
      "تعامل مع الأخطاء بوضوح."
    ],
    code: `let count = 0;\nbtn.addEventListener("click", () => { count++; out.textContent = count; });`,
    starterHtml: `<div style="display:flex;gap:12px;align-items:center;">\n  <button id="inc">+1</button>\n  <strong id="val" style="font-size:1.4rem;">0</strong>\n</div>`,
    starterCss: `body { font-family: sans-serif; padding: 24px; background: #070b14; color: #f1f5f9; }\nbutton { padding: 10px 18px; border-radius: 10px; border: 0; background: #7c3aed; color: #fff; font-weight: 700; cursor: pointer; }`,
    starterJs: `let count = 0;\ndocument.getElementById("inc")?.addEventListener("click", () => {\n  count++;\n  document.getElementById("val").textContent = count;\n  console.log("Count:", count);\n});`,
    questions: [
      { q: "ما وظيفة e.preventDefault()؟", options: ["منع السلوك الافتراضي للحدث", "حذف الفورم", "تسجيل الخروج"], answer: 0 },
      { q: "ما الكلمة المفتاحية للتصدير في ES Modules؟", options: ["export", "include", "define"], answer: 0 },
      { q: "أي دالة تختار أول عنصر مطابق؟", options: ["querySelector", "getElementsByClass", "createNode"], answer: 0 }
    ]
  }
];

const sidebarEl = document.getElementById("lessonSidebarList");
const viewerEl = document.getElementById("lessonViewer");

const escapeHtml = (str = "") =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function normalizeEmbedUrl(url = "") {
  const clean = url.trim();
  const watchMatch = clean.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = clean.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return clean;
}

export function buildStandaloneHtmlDoc(html = "", css = "", js = "") {
  const safeJs = js.replace(/<\/script>/gi, "<\\/script>");
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Madar Task</title>
  <style>${css}</style>
</head>
<body>
${html}
<script>
  try {
    ${safeJs}
  } catch (err) {
    console.error(err.message);
  }
<\/script>
</body>
</html>`;
}

export function buildLivePreviewDoc(html = "", css = "", js = "") {
  const safeJs = js.replace(/<\/script>/gi, "<\\/script>");
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <style>${css}</style>
</head>
<body>
${html}
<script>
  const sendLog = (type, args) => {
    try {
      parent.postMessage({ source: "madar-preview", type, text: args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" ") }, "*");
    } catch (_) {}
  };
  const origLog = console.log;
  const origErr = console.error;
  console.log = (...args) => { origLog(...args); sendLog("log", args); };
  console.error = (...args) => { origErr(...args); sendLog("error", args); };
  window.addEventListener("error", (e) => sendLog("error", [e.message]));
  try {
    ${safeJs}
  } catch (err) {
    sendLog("error", [err.message]);
  }
<\/script>
</body>
</html>`;
}

export function getCompletedIds() {
  try {
    const arr = JSON.parse(localStorage.getItem(COMPLETED_KEY) || "[]");
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (_) {
    return new Set();
  }
}

function saveCompletedIds(set) {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify([...set]));
  } catch (_) {}
}

function updateProgressUI() {
  const textEl = document.getElementById("progressText");
  const fillEl = document.getElementById("progressFill");
  if (!textEl || !fillEl) return;
  const done = getCompletedIds().size;
  const pct = Math.round((done / COURSE_LESSONS.length) * 100);
  textEl.textContent = `${pct}% (${done} من ${COURSE_LESSONS.length})`;
  fillEl.style.width = `${pct}%`;
}

function initFocusTimer() {
  const valEl = document.getElementById("focusTimerVal");
  const startBtn = document.getElementById("startTimerBtn");
  const resetBtn = document.getElementById("resetTimerBtn");
  if (!valEl || !startBtn || !resetBtn) return;

  let seconds = 25 * 60;
  let interval = null;

  const renderTime = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    valEl.textContent = `${m}:${s}`;
  };

  startBtn.addEventListener("click", () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
      startBtn.textContent = "استكمال";
      return;
    }
    startBtn.textContent = "إيقاف";
    interval = setInterval(() => {
      if (seconds > 0) {
        seconds--;
        renderTime();
      } else {
        clearInterval(interval);
        interval = null;
        startBtn.textContent = "ابدأ";
      }
    }, 1000);
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    seconds = 25 * 60;
    startBtn.textContent = "ابدأ";
    renderTime();
  });
}
initFocusTimer();

function initCertificateModal() {
  const modal = document.getElementById("certModal");
  const dateEl = document.getElementById("certDateText");
  document.getElementById("openCertBtn")?.addEventListener("click", () => {
    if (dateEl) dateEl.textContent = `التاريخ: ${new Date().toLocaleDateString("ar-EG")}`;
    modal?.classList.add("open");
  });
  document.getElementById("closeCertBtn")?.addEventListener("click", () => modal?.classList.remove("open"));
  document.getElementById("printCertBtn")?.addEventListener("click", () => window.print());
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
}
initCertificateModal();

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
  }, { passive: true });
}
initScrollProgress();

function getInitialLessonIndex() {
  if (!sidebarEl || !viewerEl) return 0;
  const id = new URLSearchParams(window.location.search).get("id");
  const idx = COURSE_LESSONS.findIndex(item => item.id === id);
  return idx >= 0 ? idx : 0;
}

let activeIndex = getInitialLessonIndex();

function renderLessonPage() {
  if (!sidebarEl || !viewerEl) return;
  const completed = getCompletedIds();
  updateProgressUI();

  sidebarEl.innerHTML = COURSE_LESSONS.map((lesson, idx) => `
    <button class="lesson-nav-btn ${idx === activeIndex ? "active" : ""}" data-idx="${idx}">
      ${completed.has(lesson.id) ? "✅ " : ""}${escapeHtml(lesson.title)}
    </button>
  `).join("");

  const lesson = COURSE_LESSONS[activeIndex];
  const isDone = completed.has(lesson.id);
  const savedNote = localStorage.getItem(NOTES_PREFIX + lesson.id) || "";
  const videoSrc = normalizeEmbedUrl(localStorage.getItem(VIDEOS_PREFIX + lesson.id) || lesson.videoUrl);

  viewerEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <span class="track-tag">${escapeHtml(lesson.track)}</span>
      <button class="btn ${isDone ? "btn-whatsapp" : "btn-ghost"}" id="toggleCompleteBtn" type="button">
        ${isDone ? "مكتمل ✅" : "تحديد كمكتمل"}
      </button>
    </div>

    <h2 style="font-size:1.7rem;margin:8px 0;">${escapeHtml(lesson.title)}</h2>
    <p style="color:var(--primary);font-weight:700;margin-bottom:14px;">${escapeHtml(lesson.summary)}</p>

    <div style="margin-bottom:20px;">
      <h3 style="margin-bottom:8px;">فيديو الشرح العملي</h3>
      <iframe class="video-frame" id="lessonVideoFrame" src="${escapeHtml(videoSrc)}" title="فيديو الدرس" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
        <input type="url" id="customVideoInput" placeholder="ضع رابط YouTube جديد للدرس (اختياري)" value="${escapeHtml(videoSrc)}" style="flex:1;min-width:240px;margin-bottom:0;" />
        <button class="btn btn-ghost" id="saveVideoBtn" type="button">تحديث الفيديو</button>
      </div>
    </div>

    ${lesson.explanation.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
    <ul>${lesson.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>

    <div class="code-wrap">
      <button class="copy-btn" id="copySnippetBtn" type="button">نسخ</button>
      <pre><code>${escapeHtml(lesson.code)}</code></pre>
    </div>

    <div style="margin-top:20px;">
      <h3 style="margin-bottom:8px;">ملاحظاتك على الدرس (تُحفظ تلقائياً)</h3>
      <textarea id="lessonNoteArea" rows="3" placeholder="اكتب أهم نقطة فهمتها في الدرس...">${escapeHtml(savedNote)}</textarea>
    </div>

    <div style="margin-top:22px;padding-top:20px;border-top:1px solid var(--border);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <h3>Live Playground</h3>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary" id="runCodeBtn">تشغيل الكود</button>
          <button class="btn btn-ghost" id="resetCodeBtn">إعادة ضبط</button>
        </div>
      </div>

      <div class="playground-grid">
        <div>
          <label style="display:block;font-size:0.85rem;color:var(--muted);margin-bottom:6px;">HTML</label>
          <textarea class="code-editor" id="pgHtml"></textarea>
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;color:var(--muted);margin-bottom:6px;">CSS</label>
          <textarea class="code-editor" id="pgCss"></textarea>
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;color:var(--muted);margin-bottom:6px;">JavaScript</label>
          <textarea class="code-editor" id="pgJs"></textarea>
        </div>
      </div>

      <div style="margin-top:14px;">
        <iframe class="preview-frame" id="pgPreview" sandbox="allow-scripts"></iframe>
        <div class="console-box" id="pgConsole">Console جاهز...</div>
      </div>
    </div>

    <hr style="border:none;border-top:1px solid var(--border);margin:26px 0;" />

    <h3 style="margin-bottom:12px;">أسئلة الدرس</h3>
    <div id="lessonQuizBox">
      ${lesson.questions.map((q, qIdx) => `
        <div class="submission-item">
          <div style="font-weight:700;margin-bottom:6px;">${qIdx + 1}. ${escapeHtml(q.q)}</div>
          ${q.options.map((opt, oIdx) => `
            <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${escapeHtml(opt)}</button>
          `).join("")}
        </div>
      `).join("")}
    </div>
    <button class="btn btn-primary" id="calcLessonScoreBtn">احسب درجتي</button>
    <div class="status-msg" id="lessonScoreResult"></div>
  `;

  document.getElementById("saveVideoBtn")?.addEventListener("click", () => {
    const raw = document.getElementById("customVideoInput")?.value || "";
    const embed = normalizeEmbedUrl(raw);
    if (!embed) return;
    localStorage.setItem(VIDEOS_PREFIX + lesson.id, embed);
    document.getElementById("lessonVideoFrame").src = embed;
  });

  document.getElementById("lessonNoteArea")?.addEventListener("input", (e) => {
    localStorage.setItem(NOTES_PREFIX + lesson.id, e.target.value);
  });

  document.getElementById("toggleCompleteBtn")?.addEventListener("click", () => {
    const set = getCompletedIds();
    if (set.has(lesson.id)) set.delete(lesson.id);
    else set.add(lesson.id);
    saveCompletedIds(set);
    renderLessonPage();
  });

  document.getElementById("copySnippetBtn")?.addEventListener("click", async (e) => {
    await navigator.clipboard?.writeText(lesson.code);
    e.target.textContent = "تم النسخ";
    setTimeout(() => { e.target.textContent = "نسخ"; }, 1200);
  });

  const pgHtml = document.getElementById("pgHtml");
  const pgCss = document.getElementById("pgCss");
  const pgJs = document.getElementById("pgJs");
  const pgPreview = document.getElementById("pgPreview");
  const pgConsole = document.getElementById("pgConsole");

  pgHtml.value = lesson.starterHtml;
  pgCss.value = lesson.starterCss;
  pgJs.value = lesson.starterJs;

  const onMsg = (ev) => {
    if (ev.data?.source !== "madar-preview") return;
    const color = ev.data.type === "error" ? "#f87171" : "#a7f3d0";
    pgConsole.insertAdjacentHTML("beforeend", `<div style="color:${color}">&gt; ${escapeHtml(ev.data.text)}</div>`);
  };
  window.removeEventListener("message", window.__madarPgMsg || (() => {}));
  window.__madarPgMsg = onMsg;
  window.addEventListener("message", onMsg);

  const runPreview = () => {
    pgConsole.innerHTML = "";
    pgPreview.srcdoc = buildLivePreviewDoc(pgHtml.value, pgCss.value, pgJs.value);
  };

  document.getElementById("runCodeBtn").addEventListener("click", runPreview);
  document.getElementById("resetCodeBtn").addEventListener("click", () => {
    pgHtml.value = lesson.starterHtml;
    pgCss.value = lesson.starterCss;
    pgJs.value = lesson.starterJs;
    runPreview();
  });
  runPreview();

  sidebarEl.querySelectorAll(".lesson-nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeIndex = Number(btn.dataset.idx);
      const url = new URL(window.location.href);
      url.searchParams.set("id", COURSE_LESSONS[activeIndex].id);
      history.replaceState(null, "", url);
      renderLessonPage();
    });
  });

  const userAnswers = {};
  viewerEl.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.q);
      const oIdx = Number(btn.dataset.o);
      userAnswers[qIdx] = oIdx;
      const box = btn.parentElement;
      box.querySelectorAll(".quiz-option").forEach(b => b.classList.remove("correct", "wrong"));
      if (oIdx === lesson.questions[qIdx].answer) {
        btn.classList.add("correct");
      } else {
        btn.classList.add("wrong");
        box.querySelectorAll(".quiz-option")[lesson.questions[qIdx].answer].classList.add("correct");
      }
    });
  });

  document.getElementById("calcLessonScoreBtn")?.addEventListener("click", () => {
    let score = 0;
    lesson.questions.forEach((q, idx) => { if (userAnswers[idx] === q.answer) score++; });
    document.getElementById("lessonScoreResult").textContent = `درجتك: ${score} من ${lesson.questions.length}`;
  });
}

renderLessonPage();