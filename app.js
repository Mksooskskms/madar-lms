import { MADAR_CONFIG } from "./config.js";
import { COURSE_LESSONS, buildLivePreviewDoc, buildStandaloneHtmlDoc, getCompletedIds } from "./lesson.js";

const DRAFT_KEY = "madar_task_draft_v1";
const ADMIN_UID = "505218d8-1b34-429e-b09e-2367c6241f70";

const configured =
  Boolean(MADAR_CONFIG.supabaseUrl) &&
  !MADAR_CONFIG.supabaseUrl.includes("YOUR_PROJECT_URL_HERE") &&
  Boolean(MADAR_CONFIG.supabaseKey) &&
  Boolean(window.supabase?.createClient);

const sb = configured
  ? window.supabase.createClient(MADAR_CONFIG.supabaseUrl, MADAR_CONFIG.supabaseKey)
  : null;

let activeTrack = "ALL";
let searchQuery = "";
let latestSubmissions = [];
let editingTaskId = null;

const quizzes = [
  { q: "أي وسم يمثل المحتوى الرئيسي للصفحة؟", options: ["<main>", "<aside>", "<hr>"], correct: 0 },
  { q: "ما فائدة alt في وسم <img>؟", options: ["إمكانية الوصول و SEO", "تغيير اللون", "لا شيء"], correct: 0 },
  { q: "أي وسم لربط ملف CSS خارجي؟", options: ["<link>", "<style-src>", "<import>"], correct: 0 },
  { q: "أي خاصية تمنع إرسال حقل فارغ؟", options: ["required", "readonly", "disabled"], correct: 0 },
  { q: "أي وسم يحدد خلية عنوان في الجدول؟", options: ["<th>", "<tr>", "<td>"], correct: 0 },
  { q: "أي خاصية تحمي روابط target='_blank'؟", options: ["rel='noopener'", "alt", "src"], correct: 0 },
  { q: "أين تُعرّف متغيرات CSS العامة؟", options: [":root", "body", "html"], correct: 0 },
  { q: "أي خاصية تضبط المسافة بين عناصر Grid؟", options: ["gap", "alt", "target"], correct: 0 },
  { q: "ما وظيفة box-sizing: border-box؟", options: ["حساب padding و border ضمن العرض", "إخفاء العنصر", "توسيط النص"], correct: 0 },
  { q: "أي قاعدة لتنسيق شاشات الموبايل؟", options: ["@media", "@key", "@page"], correct: 0 },
  { q: "أي خاصية أنيميشن أفضل للأداء؟", options: ["transform", "margin-left", "font-size"], correct: 0 },
  { q: "أي خاصية تتحكم في مدة الانتقال؟", options: ["transition", "clear", "float"], correct: 0 },
  { q: "ما وظيفة e.preventDefault()؟", options: ["منع السلوك الافتراضي للحدث", "حذف العنصر", "إغلاق الصفحة"], correct: 0 },
  { q: "أي كلمة لتصدير دالة في ES Modules؟", options: ["export", "include", "require"], correct: 0 },
  { q: "أي دالة تختار أول عنصر بـ CSS selector؟", options: ["querySelector", "getByIdAll", "findTag"], correct: 0 },
  { q: "أي دالة ترجع عناصر تحقق شرطاً؟", options: ["filter", "push", "shift"], correct: 0 },
  { q: "أي بنية لالتقاط أخطاء async/await؟", options: ["try / catch", "if / else", "for / in"], correct: 0 },
  { q: "أي دالة تحوّل نص JSON إلى Object؟", options: ["JSON.parse", "JSON.stringify", "String()"], correct: 0 }
];

let tasks = [
  { id: "task-1", title: "تاسك 1: صفحة شخصية بـ Semantic HTML", description: "اعمل صفحة تعريفية فيها header و main و footer." },
  { id: "task-2", title: "تاسك 2: كروت متجاوبة بـ CSS Grid", description: "صمم شبكة بطاقات تتجاوب مع الموبايل واللاب توب." },
  { id: "task-3", title: "تاسك 3: نموذج تفاعلي بـ JavaScript", description: "تحقق من الحقول واعرض رسالة نجاح بدون إعادة تحميل." }
];

const presets = {
  profile: {
    html: `<section class="card">\n  <h1>فارس محمد</h1>\n  <p>Front-End Developer</p>\n</section>`,
    css: `body { font-family: sans-serif; padding: 24px; color: #f1f5f9; }\n.card { padding: 24px; border-radius: 16px; background: #0e1626; border: 1px solid #00e5ff; }\nh1 { color: #00e5ff; margin-bottom: 6px; }`,
    js: `console.log("Profile task ready");`
  },
  grid: {
    html: `<div class="grid">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n</div>`,
    css: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 16px; }\n.box { padding: 28px; text-align: center; border-radius: 12px; background: #152036; color: #00e5ff; font-weight: 800; }`,
    js: `console.log("Grid task ready");`
  },
  counter: {
    html: `<div style="padding:24px;color:#f1f5f9;font-family:sans-serif;">\n  <button id="inc">+1</button>\n  <span id="c" style="margin-inline-start:12px;font-size:1.5rem;">0</span>\n</div>`,
    css: `button { padding: 10px 18px; border: 0; border-radius: 10px; background: #7c3aed; color: #fff; font-weight: 700; cursor: pointer; }`,
    js: `let n = 0; document.getElementById("inc")?.addEventListener("click", () => { n++; document.getElementById("c").textContent = n; console.log(n); });`
  }
};

const quizAnswers = {};
const escapeHtml = (str = "") =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function updateHeroStats() {
  const lessonsEl = document.getElementById("statLessonsCount");
  const tasksEl = document.getElementById("statTasksCount");
  const doneEl = document.getElementById("statCompletedCount");
  if (lessonsEl) lessonsEl.textContent = String(COURSE_LESSONS.length);
  if (tasksEl) tasksEl.textContent = String(tasks.length);
  if (doneEl) doneEl.textContent = String(getCompletedIds().size);
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
  }, { passive: true });
}
initScrollProgress();

document.getElementById("toggleAccentBtn")?.addEventListener("click", () => {
  const root = document.documentElement;
  const isEmerald = root.dataset.theme === "emerald";
  if (isEmerald) {
    root.dataset.theme = "";
    root.style.setProperty("--primary", "#00e5ff");
  } else {
    root.dataset.theme = "emerald";
    root.style.setProperty("--primary", "#34d399");
  }
});

const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle("visible", window.scrollY > 360);
}, { passive: true });
scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function renderLessons() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = COURSE_LESSONS.filter(l => {
    const matchTrack = activeTrack === "ALL" || l.track === activeTrack;
    const matchSearch = !q || `${l.title} ${l.summary} ${l.track}`.toLowerCase().includes(q);
    return matchTrack && matchSearch;
  });

  const box = document.getElementById("lessonsContainer");
  if (!filtered.length) {
    box.innerHTML = `<p style="color:var(--muted);">لا توجد دروس مطابقة للبحث.</p>`;
    return;
  }

  box.innerHTML = filtered.map(l => `
    <article class="card">
      <span class="track-tag">${escapeHtml(l.track)}</span>
      <h3>${escapeHtml(l.title)}</h3>
      <p style="color:var(--muted);margin-top:6px;">${escapeHtml(l.summary)}</p>
      <div style="margin-top:14px;">
        <a href="./lesson.html?id=${encodeURIComponent(l.id)}" class="btn btn-primary">مشاهدة الفيديو و Playground</a>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll("#trackFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeTrack = btn.dataset.track;
    document.querySelectorAll("#trackFilters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderLessons();
  });
});

document.getElementById("lessonSearch")?.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderLessons();
});

function renderQuiz() {
  document.getElementById("quizContainer").innerHTML = quizzes.map((item, qIdx) => `
    <div class="card">
      <h3 style="font-size:1.02rem;">${qIdx + 1}. ${escapeHtml(item.q)}</h3>
      ${item.options.map((opt, oIdx) => `
        <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${escapeHtml(opt)}</button>
      `).join("")}
    </div>
  `).join("");

  document.querySelectorAll("#quizContainer .quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.q);
      const oIdx = Number(btn.dataset.o);
      quizAnswers[qIdx] = oIdx;
      const parent = btn.parentElement;
      parent.querySelectorAll(".quiz-option").forEach(b => b.classList.remove("correct", "wrong"));
      if (oIdx === quizzes[qIdx].correct) {
        btn.classList.add("correct");
      } else {
        btn.classList.add("wrong");
        parent.querySelectorAll(".quiz-option")[quizzes[qIdx].correct].classList.add("correct");
      }
    });
  });
}

document.getElementById("calcMainQuizBtn")?.addEventListener("click", () => {
  let score = 0;
  quizzes.forEach((q, i) => { if (quizAnswers[i] === q.correct) score++; });
  document.getElementById("mainQuizResult").textContent = `درجتك: ${score} من ${quizzes.length}`;
});

function renderTasks() {
  document.getElementById("tasksList").innerHTML = tasks.map(t => `
    <div class="submission-item">
      <strong>${escapeHtml(t.title)}</strong>
      <p style="color:var(--muted);font-size:0.9rem;margin-top:4px;">${escapeHtml(t.description)}</p>
    </div>
  `).join("");

  document.getElementById("taskSelect").innerHTML = tasks.map(t => `
    <option value="${escapeHtml(t.title)}">${escapeHtml(t.title)}</option>
  `).join("");

  renderAdminTasksList();
  updateHeroStats();
}

function renderAdminTasksList() {
  const box = document.getElementById("adminTasksList");
  if (!box) return;
  box.innerHTML = tasks.map(t => `
    <div class="submission-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <div>
        <strong>${escapeHtml(t.title)}</strong>
        <div style="color:var(--muted);font-size:0.84rem;">${escapeHtml(t.description)}</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-ghost" type="button" data-edit-task="${escapeHtml(String(t.id))}" style="padding:6px 10px;font-size:0.8rem;">تعديل</button>
        <button class="btn btn-danger" type="button" data-del-task="${escapeHtml(String(t.id))}" style="padding:6px 10px;font-size:0.8rem;">حذف</button>
      </div>
    </div>
  `).join("");

  box.querySelectorAll("button[data-edit-task]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.editTask;
      const found = tasks.find(x => String(x.id) === id);
      if (!found) return;
      editingTaskId = found.id;
      document.getElementById("taskFormModeTitle").textContent = "تعديل تاسك حالي";
      document.getElementById("newTaskTitle").value = found.title;
      document.getElementById("newTaskDesc").value = found.description;
      document.getElementById("addTaskBtn").textContent = "حفظ التعديل";
      document.getElementById("cancelEditTaskBtn").style.display = "inline-flex";
    });
  });

  box.querySelectorAll("button[data-del-task]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.delTask;
      if (!confirm("تأكيد حذف التاسك؟")) return;
      if (sb) {
        const { error } = await sb.from("tasks").delete().eq("id", id);
        if (error) return alert("خطأ الحذف: " + error.message);
      }
      tasks = tasks.filter(x => String(x.id) !== id);
      renderTasks();
    });
  });
}

const studentNameEl = document.getElementById("studentName");
const taskSelectEl = document.getElementById("taskSelect");
const taskHtmlEl = document.getElementById("taskHtml");
const taskCssEl = document.getElementById("taskCss");
const taskJsEl = document.getElementById("taskJs");
const taskLinkEl = document.getElementById("taskLink");
const taskPreviewEl = document.getElementById("taskPreview");
const taskConsoleEl = document.getElementById("taskConsole");
const taskChecklistEl = document.getElementById("taskChecklist");

const defaultTaskDraft = { name: "", ...presets.profile, link: "" };

function runTaskChecklist() {
  if (!taskChecklistEl) return;
  const html = taskHtmlEl?.value || "";
  const css = taskCssEl?.value || "";
  const js = taskJsEl?.value || "";
  const checks = [
    { ok: /<[a-z]+[\s>]/i.test(html), label: "يحتوي على وسم HTML صالح" },
    { ok: /\{[\s\S]*\}/.test(css), label: "يحتوي على تنسيقات CSS" },
    { ok: js.trim().length > 0, label: "يحتوي على كود JavaScript" }
  ];
  taskChecklistEl.innerHTML = checks.map(c =>
    `<div class="${c.ok ? "check-pass" : "check-fail"}">${c.ok ? "✅" : "•"} ${c.label}</div>`
  ).join("");
}

function loadTaskDraft() {
  let draft = defaultTaskDraft;
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (saved) draft = { ...defaultTaskDraft, ...saved };
  } catch (_) {}

  if (studentNameEl) studentNameEl.value = draft.name;
  if (taskHtmlEl) taskHtmlEl.value = draft.html;
  if (taskCssEl) taskCssEl.value = draft.css;
  if (taskJsEl) taskJsEl.value = draft.js;
  if (taskLinkEl) taskLinkEl.value = draft.link;
  runTaskChecklist();
}

function saveTaskDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      name: studentNameEl?.value || "",
      html: taskHtmlEl?.value || "",
      css: taskCssEl?.value || "",
      js: taskJsEl?.value || "",
      link: taskLinkEl?.value || ""
    }));
  } catch (_) {}
}

[studentNameEl, taskHtmlEl, taskCssEl, taskJsEl, taskLinkEl].forEach(el => {
  el?.addEventListener("input", () => {
    saveTaskDraft();
    runTaskChecklist();
  });
});

window.addEventListener("message", (ev) => {
  if (ev.data?.source !== "madar-preview" || !taskConsoleEl) return;
  const color = ev.data.type === "error" ? "#f87171" : "#a7f3d0";
  taskConsoleEl.insertAdjacentHTML("beforeend", `<div style="color:${color}">&gt; ${escapeHtml(ev.data.text)}</div>`);
});

function runTaskPreview() {
  if (!taskPreviewEl) return;
  if (taskConsoleEl) taskConsoleEl.innerHTML = "";
  taskPreviewEl.srcdoc = buildLivePreviewDoc(
    taskHtmlEl?.value || "",
    taskCssEl?.value || "",
    taskJsEl?.value || ""
  );
  runTaskChecklist();
}

document.querySelectorAll("button[data-preset]").forEach(btn => {
  btn.addEventListener("click", () => {
    const p = presets[btn.dataset.preset];
    if (!p) return;
    document.querySelectorAll("button[data-preset]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    taskHtmlEl.value = p.html;
    taskCssEl.value = p.css;
    taskJsEl.value = p.js;
    saveTaskDraft();
    runTaskPreview();
  });
});

document.getElementById("runTaskPreviewBtn")?.addEventListener("click", runTaskPreview);

document.getElementById("downloadHtmlBtn")?.addEventListener("click", () => {
  const doc = buildStandaloneHtmlDoc(taskHtmlEl?.value || "", taskCssEl?.value || "", taskJsEl?.value || "");
  const blob = new Blob([doc], { type: "text/html;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "madar-task.html";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("resetTaskDraftBtn")?.addEventListener("click", () => {
  localStorage.removeItem(DRAFT_KEY);
  loadTaskDraft();
  runTaskPreview();
});

async function saveSubmissionCopy(studentName, lessonId, solutionText) {
  if (!sb) return;
  await sb.from("task_submissions").insert([{
    student_name: studentName,
    lesson_id: lessonId,
    solution_text: solutionText,
    status: "pending"
  }]);
}

document.getElementById("taskForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = studentNameEl?.value.trim() || "طالب";
  const task = taskSelectEl?.value || "";
  const link = taskLinkEl?.value.trim() || "";
  const codeBlock = [
    `HTML:\n${taskHtmlEl?.value || ""}`,
    `CSS:\n${taskCssEl?.value || ""}`,
    `JS:\n${taskJsEl?.value || ""}`,
    link ? `Link: ${link}` : ""
  ].filter(Boolean).join("\n\n");

  await saveSubmissionCopy(name, task, codeBlock);

  const msg = encodeURIComponent(
    `تسليم تاسك منصة Madar\nالاسم: ${name}\nالتاسك: ${task}\n\n${codeBlock}`
  );
  window.open(`https://wa.me/${MADAR_CONFIG.whatsappNumber}?text=${msg}`, "_blank", "noopener");
});

async function loadTasksFromSupabase() {
  if (!sb) return;
  const { data, error } = await sb.from("tasks").select("*").order("created_at", { ascending: false });
  if (!error && data && data.length) {
    tasks = data;
    renderTasks();
  }
}

const adminModal = document.getElementById("adminModal");
const authStatus = document.getElementById("adminAuthStatus");

document.getElementById("openAdminBtn")?.addEventListener("click", async () => {
  if (!adminModal) return;
  adminModal.classList.add("open");
  await syncAdminSession();
});

document.getElementById("closeAdminBtn")?.addEventListener("click", () => adminModal?.classList.remove("open"));
adminModal?.addEventListener("click", (e) => { if (e.target === adminModal) adminModal.classList.remove("open"); });

document.getElementById("copyAdminSqlBtn")?.addEventListener("click", async () => {
  const sql = `insert into public.admins (user_id) values ('${ADMIN_UID}') on conflict (user_id) do nothing;`;
  await navigator.clipboard?.writeText(sql);
  authStatus.textContent = "تم نسخ SQL الأدمن. نفّذه في Supabase SQL Editor.";
});

async function clearStaleAuthSession() {
  await sb?.auth.signOut({ scope: "local" }).catch(() => {});
  Object.keys(localStorage).forEach((k) => {
    if (k.startsWith("sb-") && k.endsWith("-auth-token")) localStorage.removeItem(k);
  });
}

async function syncAdminSession() {
  if (!sb) {
    authStatus.textContent = "تأكد من إعداد Supabase في config.js.";
    return;
  }
  const { data: sessionData, error: sessionErr } = await sb.auth.getUser();
  if (sessionErr) {
    if (/sub claim in JWT does not exist/i.test(sessionErr.message)) {
      await clearStaleAuthSession();
      document.getElementById("adminLoginBox").style.display = "block";
      document.getElementById("adminPanelBox").style.display = "none";
      authStatus.textContent = "تم تنظيف جلسة قديمة، سجّل دخولك من جديد.";
      return;
    }
    authStatus.textContent = "خطأ جلسة: " + sessionErr.message;
    return;
  }
  const user = sessionData?.user;
  if (!user) {
    document.getElementById("adminLoginBox").style.display = "block";
    document.getElementById("adminPanelBox").style.display = "none";
    return;
  }
  const { data: adminRow, error: adminErr } = await sb
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminErr) {
    authStatus.textContent = "خطأ جدول admins: " + adminErr.message;
    return;
  }
  if (!adminRow) {
    authStatus.textContent = `الحساب (${user.email}) مسجل لكن الـ UID (${user.id}) مش في جدول admins.`;
    return;
  }
  document.getElementById("adminLoginBox").style.display = "none";
  document.getElementById("adminPanelBox").style.display = "block";
  document.getElementById("adminUserLabel").textContent = `أدمن: ${user.email}`;
  renderAdminTasksList();
  await loadSubmissions();
}

document.getElementById("adminLoginBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("adminEmailInput").value.trim();
  const password = document.getElementById("adminPassInput").value;
  authStatus.textContent = "جاري تسجيل الدخول...";
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    authStatus.textContent = "فشل الدخول: " + error.message;
    return;
  }
  authStatus.textContent = "";
  await syncAdminSession();
});

const signOutAdmin = async () => {
  if (!sb) return;
  await clearStaleAuthSession();
  document.getElementById("adminPanelBox").style.display = "none";
  document.getElementById("adminLoginBox").style.display = "block";
  authStatus.textContent = "تم تسجيل الخروج.";
};

document.getElementById("adminLogoutBtn")?.addEventListener("click", signOutAdmin);
document.getElementById("adminLogoutLoginBtn")?.addEventListener("click", signOutAdmin);

function resetTaskFormMode() {
  editingTaskId = null;
  document.getElementById("taskFormModeTitle").textContent = "إضافة تاسك جديد";
  document.getElementById("addTaskBtn").textContent = "نشر التاسك";
  document.getElementById("cancelEditTaskBtn").style.display = "none";
  document.getElementById("newTaskTitle").value = "";
  document.getElementById("newTaskDesc").value = "";
}

document.getElementById("cancelEditTaskBtn")?.addEventListener("click", resetTaskFormMode);

document.getElementById("addTaskBtn")?.addEventListener("click", async () => {
  const title = document.getElementById("newTaskTitle").value.trim();
  const description = document.getElementById("newTaskDesc").value.trim();
  if (!title || !description) return;

  if (editingTaskId !== null) {
    const { error } = await sb.from("tasks").update({ title, description }).eq("id", editingTaskId);
    if (error) return alert("خطأ التعديل: " + error.message);
    resetTaskFormMode();
    await loadTasksFromSupabase();
    alert("تم تعديل التاسك ✅");
    return;
  }

  const { error } = await sb.from("tasks").insert([{ title, description }]);
  if (error) return alert("خطأ: " + error.message);
  resetTaskFormMode();
  await loadTasksFromSupabase();
  alert("تم نشر التاسك ✅");
});

document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
  if (!latestSubmissions.length) return alert("لا توجد تسليمات لتصديرها.");
  const rows = [
    ["Student Name", "Task / Lesson", "Status", "Created At"],
    ...latestSubmissions.map(r => [
      r.student_name || "",
      r.lesson_id || "",
      r.status || "pending",
      r.created_at || ""
    ])
  ];
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "madar-submissions.csv";
  a.click();
  URL.revokeObjectURL(url);
});

async function loadSubmissions() {
  const box = document.getElementById("submissionsList");
  const { data, error } = await sb.from("task_submissions").select("*").order("created_at", { ascending: false });
  if (error) {
    box.innerHTML = `<p style="color:#f87171">${escapeHtml(error.message)}</p>`;
    return;
  }
  latestSubmissions = data || [];
  if (!latestSubmissions.length) {
    box.innerHTML = `<p style="color:var(--muted)">لا توجد تسليمات حتى الآن.</p>`;
    return;
  }
  box.innerHTML = latestSubmissions.map(row => `
    <div class="submission-item">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <strong>${escapeHtml(row.student_name)}</strong>
        <span style="color:var(--primary)">${escapeHtml(row.lesson_id)}</span>
      </div>
      <pre><code>${escapeHtml(row.solution_text || "")}</code></pre>
      <div style="display:flex;gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap;">
        <button class="btn btn-whatsapp" data-sub-id="${row.id}" data-status="approved">قبول</button>
        <button class="btn btn-danger" data-sub-id="${row.id}" data-status="rejected">رفض</button>
        <span class="status-badge ${escapeHtml(row.status || "pending")}">${escapeHtml(row.status || "pending")}</span>
      </div>
    </div>
  `).join("");

  box.querySelectorAll("button[data-sub-id]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.subId;
      const status = btn.dataset.status;
      const { error: upErr } = await sb.from("task_submissions").update({ status }).eq("id", id);
      if (upErr) return alert(upErr.message);
      await loadSubmissions();
    });
  });
}

renderLessons();
renderQuiz();
renderTasks();
loadTaskDraft();
runTaskPreview();
loadTasksFromSupabase();