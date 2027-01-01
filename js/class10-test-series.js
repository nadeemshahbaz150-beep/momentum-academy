/* The Momentum Academy — Class 10th CBSE Board Paid Test Series (2 Jan – 10 Feb 2027) */
(function () {
  "use strict";

  // =========================================================================
  // 1. BACKEND & TEST STATUS CONFIGURATION (Edit here to flip tests LIVE)
  // =========================================================================
  // ONE-LINE BACKEND SWITCH: paste the deployed Google Apps Script Web App URL
  // (ends with /exec) between the quotes below to connect the Google Sheet backend
  // "TMA Class 10 CBSE 2027 Test Series". Leave empty ("") to keep the page in demo-only mode.
  // Demo passcodes (TMA-DEMO, TMA-2027) always work locally/offline, with or without the backend.
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6G27y-TuquLyoCTm-COLWC2J-NvO2PffCbF-m-LUMznIHUllhr3ACKvAXb1AlTojj/exec";

  const WHATSAPP_NUMBER = "919653318038";
  const DEMO_PASSCODES = ["TMA-DEMO", "TMA-2027"];

  const PHASES = [
    {
      id: "phase1",
      label: "Phase 1: Part-Syllabus (9 Tests)",
      title: "Phase 1 — Part-Syllabus Mastery",
      meta: "40 Marks • 1.5 Hours • Chapter-Group Mastery",
    },
    {
      id: "phase2",
      label: "Phase 2: Half-Syllabus (6 Tests)",
      title: "Phase 2 — Half-Syllabus Board Pattern",
      meta: "80 Marks • 3 Hours • CBSE Sections A–E",
    },
    {
      id: "phase3",
      label: "Phase 3: Full Pre-Boards (6 Tests)",
      title: "Phase 3 — Full-Syllabus Pre-Boards",
      meta: "80 Marks • 3 Hours • Full CBSE Pattern + 15 min Reading Time",
    },
  ];

  // Flip any test status between "LIVE" and "LOCKED" in 1 line:
  const TEST_CONFIG = [
    // Phase 1 — Part-Syllabus Mastery (40M, 1.5h)
    { id: "T1",  num: 1,  phase: "phase1", date: "2 Jan 2027",  day: "Sat", subject: "Maths",   title: "Maths Part 1",   syllabus: "Ch 1–5 (Real Numbers, Polynomials, Linear Eq., Quadratic Eq., AP)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE", paperPdfUrl: "" },
    { id: "T2",  num: 2,  phase: "phase1", date: "4 Jan 2027",  day: "Mon", subject: "Science", title: "Science Part 1", syllabus: "Chemistry Ch 1–4 (Chemical Reactions, Acids-Bases, Metals, Carbon)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T3",  num: 3,  phase: "phase1", date: "6 Jan 2027",  day: "Wed", subject: "SST",     title: "SST Part 1",     syllabus: "Full History + Map Work", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T4",  num: 4,  phase: "phase1", date: "8 Jan 2027",  day: "Fri", subject: "Maths",   title: "Maths Part 2",   syllabus: "Ch 6–10 (Triangles, Coordinate Geometry, Trigonometry, Circles)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T5",  num: 5,  phase: "phase1", date: "10 Jan 2027", day: "Sun", subject: "Science", title: "Science Part 2", syllabus: "Biology Ch 5–8, 13 (Life Processes, Control, Reproduction, Heredity, Environment)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T6",  num: 6,  phase: "phase1", date: "12 Jan 2027", day: "Tue", subject: "SST",     title: "SST Part 2",     syllabus: "Geography + Economics", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE", holidayAfter: "14 Jan 2027 (Thu) — Makar Sankranti Holiday" },
    { id: "T7",  num: 7,  phase: "phase1", date: "15 Jan 2027", day: "Fri", subject: "Maths",   title: "Maths Part 3",   syllabus: "Ch 11–14 (Areas Related to Circles, Surface Areas & Volumes, Statistics, Probability)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T8",  num: 8,  phase: "phase1", date: "17 Jan 2027", day: "Sun", subject: "Science", title: "Science Part 3", syllabus: "Physics Ch 9–12 (Light, Human Eye, Electricity, Magnetic Effects)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T9",  num: 9,  phase: "phase1", date: "19 Jan 2027", day: "Tue", subject: "SST",     title: "SST Part 3",     syllabus: "Full Civics + Full Map Work", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },

    // Phase 2 — Half-Syllabus Board Pattern (80M, 3h, CBSE Sec A–E)
    { id: "T10", num: 10, phase: "phase2", date: "21 Jan 2027", day: "Thu", subject: "Maths",   title: "Maths Half 1",   syllabus: "Ch 1–7 (CBSE Sections A–E Board Pattern)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED" },
    { id: "T11", num: 11, phase: "phase2", date: "23 Jan 2027", day: "Sat", subject: "Science", title: "Science Half 1", syllabus: "Ch 1–6 (CBSE Sections A–E Board Pattern)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED" },
    { id: "T12", num: 12, phase: "phase2", date: "25 Jan 2027", day: "Mon", subject: "SST",     title: "SST Half 1",     syllabus: "History + Civics (CBSE Sections A–E Board Pattern)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED", holidayAfter: "26 Jan 2027 (Tue) — Republic Day Holiday" },
    { id: "T13", num: 13, phase: "phase2", date: "27 Jan 2027", day: "Wed", subject: "Maths",   title: "Maths Half 2",   syllabus: "Ch 8–14 (CBSE Sections A–E Board Pattern)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED" },
    { id: "T14", num: 14, phase: "phase2", date: "29 Jan 2027", day: "Fri", subject: "Science", title: "Science Half 2", syllabus: "Ch 7–13 (CBSE Sections A–E Board Pattern)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED" },
    { id: "T15", num: 15, phase: "phase2", date: "30 Jan 2027", day: "Sat", subject: "SST",     title: "SST Half 2",     syllabus: "Geography + Economics + Map (CBSE Sections A–E)", marks: 80, durationMin: 180, durationLabel: "3 Hours", status: "LOCKED" },

    // Phase 3 — Full-Syllabus Pre-Boards (80M, 3h + 15m reading time)
    { id: "T16", num: 16, phase: "phase3", date: "1 Feb 2027",  day: "Mon", subject: "Science", title: "Science Pre-Board 1", syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
    { id: "T17", num: 17, phase: "phase3", date: "3 Feb 2027",  day: "Wed", subject: "Maths",   title: "Maths Pre-Board 1",   syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
    { id: "T18", num: 18, phase: "phase3", date: "4 Feb 2027",  day: "Thu", subject: "SST",     title: "SST Pre-Board 1",     syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
    { id: "T19", num: 19, phase: "phase3", date: "6 Feb 2027",  day: "Sat", subject: "Science", title: "Science Pre-Board 2", syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
    { id: "T20", num: 20, phase: "phase3", date: "8 Feb 2027",  day: "Mon", subject: "Maths",   title: "Maths Pre-Board 2",   syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
    { id: "T21", num: 21, phase: "phase3", date: "10 Feb 2027", day: "Wed", subject: "SST",     title: "SST Pre-Board 2",     syllabus: "Full Syllabus (CBSE Pattern + 15 min Reading Time)", marks: 80, durationMin: 195, durationLabel: "3h + 15m", status: "LOCKED" },
  ];

  // Date lock (Sir, 31 Dec 2026): each test opens only from 00:00 IST on its own date.
  (function () {
    var M = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    var ist = new Date(Date.now() + 5.5 * 3600 * 1000);
    var today = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate());
    TEST_CONFIG.forEach(function (t) {
      var p = String(t.date || "").trim().split(/\s+/);
      var d = Date.UTC(parseInt(p[2], 10), M[p[1]], parseInt(p[0], 10));
      if (isNaN(d)) return;
      t.status = d > today ? "LOCKED" : "LIVE";
    });
  })();


  // Papers are loaded from js/cbse10-papers.js (window.CBSE10_PAPERS) so they can
  // easily be served from the backend later. Never silently fall back to another test.
  function getPaper(testId) {
    const bank = window.CBSE10_PAPERS || {};
    const p = bank[testId];
    if (!p || !Array.isArray(p.partA) || !p.partA.length || !Array.isArray(p.partB) || !p.partB.length) {
      return null;
    }
    return p;
  }

  function paperPartMarks(paper, test) {
    const objMarks = paper && Array.isArray(paper.partA) ? paper.partA.length : 0;
    const subjMarks = paper && Array.isArray(paper.partB)
      ? paper.partB.reduce(function (sum, item) { return sum + (item.marks || 0); }, 0)
      : 0;
    const totalMarks = (objMarks + subjMarks) || (test ? test.marks : 40);
    return { objMarks: objMarks, subjMarks: subjMarks, totalMarks: totalMarks };
  }

  const MAX_COPY_FILE_BYTES = 5 * 1024 * 1024;
  const MAX_COPY_FILES = 8;
  const ALLOWED_COPY_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

  // =========================================================================
  // 2. STATE & STORAGE HELPERS
  // =========================================================================
  const LS_KEY = "tma_c10_paid_attempts_v1";
  let activeTab = "phase1";
  let currentModalTest = null;
  let runnerState = null;

  function getLocalAttempts() {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveLocalAttempt(passcode, testId, record) {
    const all = getLocalAttempts();
    all[passcode + "::" + testId] = record;
    try { localStorage.setItem(LS_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function hasLocalAttempt(passcode, testId) {
    const all = getLocalAttempts();
    return Boolean(all[passcode + "::" + testId]);
  }
  function clearDemoAttempts() {
    const all = getLocalAttempts();
    Object.keys(all).forEach(function (key) {
      if (DEMO_PASSCODES.some(function (p) { return key.indexOf(p + "::") === 0; })) {
        delete all[key];
      }
    });
    try { localStorage.setItem(LS_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 3. DASHBOARD RENDERING
  // =========================================================================
  function subjectClass(subj) {
    const s = subj.toLowerCase();
    if (s.indexOf("math") !== -1) return "maths";
    if (s.indexOf("sci") !== -1) return "science";
    return "sst";
  }

  function renderDashboard() {
    const container = document.getElementById("pts-dashboard-body");
    if (!container) return;

    const phasesToShow = activeTab === "all"
      ? PHASES
      : PHASES.filter(function (p) { return p.id === activeTab; });

    let html = "";
    phasesToShow.forEach(function (phase) {
      const tests = TEST_CONFIG.filter(function (t) { return t.phase === phase.id; });
      html += '<div class="pts-phase-block">';
      html += '<div class="pts-phase-head"><h3>' + escapeHtml(phase.title) + '</h3><div class="meta">' + escapeHtml(phase.meta) + '</div></div>';
      html += '<div class="pts-grid">';

      tests.forEach(function (t) {
        const isLive = t.status === "LIVE";
        const numStr = String(t.num).padStart(2, "0");
        html += '<article class="pts-card ' + (isLive ? "is-live" : "") + '">';
        html += '<div class="pts-card-top"><span class="pts-num">Test ' + numStr + '</span>';
        html += '<span class="pts-status ' + (isLive ? "live" : "locked") + '">' + (isLive ? "LIVE" : "LOCKED") + '</span></div>';
        html += '<div class="pts-date">📅 ' + escapeHtml(t.date) + ' (' + escapeHtml(t.day) + ')</div>';
        html += '<span class="pts-subj ' + subjectClass(t.subject) + '">' + escapeHtml(t.subject) + '</span>';
        html += '<h4>' + escapeHtml(t.title) + '</h4>';
        html += '<p class="pts-syllabus">' + escapeHtml(t.syllabus) + '</p>';
        html += '<div class="pts-card-meta"><span>📝 ' + t.marks + ' Marks</span><span>⏱ ' + escapeHtml(t.durationLabel) + '</span></div>';
        html += '<div class="pts-card-foot">';
        const hasPaper = !!getPaper(t.id);
        if (isLive && hasPaper) {
          html += '<button type="button" class="btn btn-navy" data-attempt-test="' + t.id + '">Attempt Test →</button>';
        } else if (isLive && !hasPaper) {
          html += '<button type="button" class="btn btn-locked" data-coming-soon="' + t.id + '">⏳ Paper jald aayega</button>';
        } else {
          html += '<button type="button" class="btn btn-locked" data-register-test="' + t.id + '">🔒 Unlock All 21 Tests — ₹100</button>';
          if (!hasPaper) {
            html += '<button type="button" class="btn btn-outline-navy" style="margin-top:.45rem;width:100%;font-size:.82rem;padding:.45rem .75rem" data-coming-soon="' + t.id + '">Paper jald aayega • View Status</button>';
          }
        }
        html += '</div></article>';

        if (t.holidayAfter) {
          html += '<div class="pts-holiday" role="note">🗓️ <span>' + escapeHtml(t.holidayAfter) + '</span></div>';
        }
      });

      html += '</div></div>';
    });

    container.innerHTML = html;

    container.querySelectorAll("[data-attempt-test]").forEach(function (btn) {
      btn.addEventListener("click", function () { openPasscodeModal(btn.getAttribute("data-attempt-test")); });
    });
    container.querySelectorAll("[data-coming-soon]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tid = btn.getAttribute("data-coming-soon");
        const t = TEST_CONFIG.find(function (x) { return x.id === tid; });
        if (t) renderPaperComingSoon(t);
      });
    });
    container.querySelectorAll("[data-register-test]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tid = btn.getAttribute("data-register-test");
        const regEl = document.getElementById("register");
        if (regEl) regEl.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll(".pts-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTab = btn.getAttribute("data-phase") || "phase1";
        document.querySelectorAll(".pts-tab").forEach(function (b) {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        renderDashboard();
      });
    });
  }

  // =========================================================================
  // 4. WHATSAPP PRE-FILL REGISTRATION BOX
  // =========================================================================
  function populateTestDropdown() {
    const sel = document.getElementById("reg-series");
    if (sel) sel.value = "Complete Class 10 CBSE 21-Test Series (₹100)";
  }

  function updateWhatsAppLink() {
    const nameEl = document.getElementById("reg-name");
    const classEl = document.getElementById("reg-class");
    const schoolEl = document.getElementById("reg-school");
    const previewEl = document.getElementById("reg-wa-preview");
    const linkEl = document.getElementById("reg-wa-btn");
    if (!linkEl) return;

    const name = (nameEl && nameEl.value.trim()) || "[Student Name]";
    const cls = (classEl && classEl.value.trim()) || "Class 10 (CBSE)";
    const school = (schoolEl && schoolEl.value.trim()) || "[School Name]";
    const selectedLabel = "Complete Class 10 CBSE 21-Test Series (₹100)";

    const msg = [
      "Hello Sir, I want to register for The Momentum Academy Class 10th CBSE Board Paid Test Series (Jan–Feb 2027).",
      "",
      "Student Name: " + name,
      "Class: " + cls,
      "School: " + school,
      "Series: " + selectedLabel,
      "",
      "I am attaching my UPI payment screenshot below. Please share my unique Student Passcode (TMA-XXXX)."
    ].join("\n");

    if (previewEl) previewEl.textContent = msg;
    linkEl.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function initRegistrationForm() {
    populateTestDropdown();
    ["reg-name", "reg-class", "reg-school"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateWhatsAppLink);
      if (el) el.addEventListener("change", updateWhatsAppLink);
    });
    updateWhatsAppLink();
  }

  // =========================================================================
  // 5. PASSCODE GATE MODAL & BACKEND VERIFICATION
  // =========================================================================
  function renderPaperComingSoon(test) {
    if (runnerState && runnerState.timerId) {
      clearInterval(runnerState.timerId);
      runnerState.timerId = null;
    }
    runnerState = null;
    const wrap = document.getElementById("pts-runner-wrap");
    const barTitle = document.getElementById("pts-runner-title");
    const barStudent = document.getElementById("pts-runner-student");
    const timerEl = document.getElementById("pts-runner-timer");
    const body = document.getElementById("pts-runner-content");
    if (!wrap || !body) return;

    if (barTitle) barTitle.textContent = "Test " + String(test.num).padStart(2, "0") + ": " + test.title + " (" + test.marks + " Marks)";
    if (barStudent) barStudent.textContent = test.subject + " • " + test.date;
    if (timerEl) { timerEl.textContent = "⏳ Coming Soon"; timerEl.classList.remove("warn"); }

    body.innerHTML =
      '<div class="pts-result-card" id="pts-coming-soon-box" style="text-align:center;max-width:680px;margin:1.5rem auto">' +
      '<p class="pts-syllabus-badge" style="margin:0 auto .8rem">CBSE Class 10 Board 2027 Paid Test Series</p>' +
      '<h2 style="margin:.2rem 0 .6rem;color:var(--navy-dark)">Paper jald aayega — Paper Coming Soon</h2>' +
      '<p style="font-size:1rem;color:var(--navy);font-weight:600;margin:0 0 .5rem">Test ' + String(test.num).padStart(2, "0") + ': ' + escapeHtml(test.title) + ' (' + escapeHtml(test.subject) + ')</p>' +
      '<p style="margin:0 0 .75rem;color:var(--muted)">Scheduled Date: <strong>' + escapeHtml(test.date) + ' (' + escapeHtml(test.day) + ')</strong> • ' + test.marks + ' Marks • ' + escapeHtml(test.durationLabel) + '</p>' +
      '<p style="margin:0 auto 1rem;max-width:540px;color:var(--muted)">Syllabus: ' + escapeHtml(test.syllabus) + '</p>' +
      '<p class="pts-alert info" style="max-width:560px;margin:.8rem auto 1.2rem">Is test ka question paper abhi upload ho raha hai. Paper schedule date se pehle yahan live ho jayega. Aapka attempt safe hai aur use nahi hua hai.</p>' +
      '<div style="display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-navy" id="pts-close-coming-soon">← Back to 21-Test Dashboard</button>' +
      '<a class="btn btn-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent("Hello Sir, when will Test " + String(test.num).padStart(2, "0") + " (" + test.title + ") paper be live?") + '" target="_blank" rel="noopener">Ask Sir on WhatsApp (96533 18038)</a>' +
      '</div></div>';

    wrap.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("pts-close-coming-soon");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        wrap.classList.add("hidden");
        document.body.style.overflow = "";
      });
    }
  }

  function openPasscodeModal(testId) {
    const test = TEST_CONFIG.find(function (t) { return t.id === testId; });
    if (!test) return;
    if (!getPaper(test.id)) {
      renderPaperComingSoon(test);
      return;
    }
    currentModalTest = test;

    const backdrop = document.getElementById("pts-modal-backdrop");
    const titleEl = document.getElementById("pts-modal-title");
    const metaEl = document.getElementById("pts-modal-meta");
    const alertEl = document.getElementById("pts-modal-alert");
    const resetWrap = document.getElementById("pts-demo-reset-wrap");

    if (titleEl) titleEl.textContent = "Unlock Test " + String(test.num).padStart(2, "0") + ": " + test.title;
    if (metaEl) {
      metaEl.innerHTML = "<strong>" + escapeHtml(test.date) + " (" + escapeHtml(test.day) + ")</strong> • " + escapeHtml(test.subject) + "<br>" +
        "Syllabus: " + escapeHtml(test.syllabus) + "<br>" +
        "<strong>" + test.marks + " Marks • " + escapeHtml(test.durationLabel) + " • 1 Attempt Only</strong>";
    }
    if (alertEl) { alertEl.className = "pts-alert hidden"; alertEl.textContent = ""; }
    if (resetWrap) resetWrap.classList.add("hidden");
    if (backdrop) {
      backdrop.classList.remove("hidden");
      const nameInput = document.getElementById("gate-name");
      if (nameInput) nameInput.focus();
    }
  }

  function closePasscodeModal() {
    const backdrop = document.getElementById("pts-modal-backdrop");
    if (backdrop) backdrop.classList.add("hidden");
  }

  function showModalAlert(msg, type, showDemoReset) {
    const alertEl = document.getElementById("pts-modal-alert");
    const resetWrap = document.getElementById("pts-demo-reset-wrap");
    if (alertEl) {
      alertEl.textContent = msg;
      alertEl.className = "pts-alert " + (type || "err");
    }
    if (resetWrap) {
      resetWrap.classList.toggle("hidden", !showDemoReset);
    }
  }

  async function verifyPasscode(name, phone, passcode, test) {
    if (!getPaper(test.id)) {
      return {
        ok: false,
        message: "Paper jald aayega — Paper coming soon for " + test.title + " (" + test.date + ").",
        isDemo: false,
      };
    }
    const cleanCode = passcode.trim().toUpperCase();
    const isDemo = DEMO_PASSCODES.indexOf(cleanCode) !== -1;

    if (APPS_SCRIPT_URL && !isDemo) {
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "verify",
            passcode: cleanCode,
            testId: test.id,
            studentName: name,
            phone: phone,
          }),
        });
        const data = await res.json();
        if (!data.ok) {
          return { ok: false, message: data.message || "Passcode verification failed.", isDemo: false };
        }
        return { ok: true, mode: "live", passcode: cleanCode };
      } catch (err) {
        return { ok: false, message: "Could not reach the verification server. Please check your internet and try again.", isDemo: false };
      }
    }

    if (!isDemo) {
      return {
        ok: false,
        message: APPS_SCRIPT_URL
          ? "Invalid passcode. Please check your TMA-XXXX passcode or contact Sir on WhatsApp 96533 18038."
          : "Passcode not recognized. Use TMA-DEMO to preview the test interface, or contact Sir on WhatsApp 96533 18038 after registering.",
        isDemo: false,
      };
    }

    if (hasLocalAttempt(cleanCode, test.id)) {
      return {
        ok: false,
        message: "Passcode " + cleanCode + " has already submitted " + test.title + ". Each student gets 1 attempt for each test.",
        isDemo: true,
      };
    }

    return { ok: true, mode: "demo", passcode: cleanCode };
  }

  function initPasscodeModal() {
    const closeBtn = document.getElementById("pts-modal-close");
    const backdrop = document.getElementById("pts-modal-backdrop");
    const form = document.getElementById("pts-gate-form");
    const resetBtn = document.getElementById("pts-demo-reset-btn");

    if (closeBtn) closeBtn.addEventListener("click", closePasscodeModal);
    if (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closePasscodeModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePasscodeModal();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        clearDemoAttempts();
        showModalAlert("Demo attempt cleared! You can now click Verify & Start Test again with TMA-DEMO.", "info", false);
      });
    }

    if (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (!currentModalTest) return;

        const name = document.getElementById("gate-name").value.trim();
        const phone = document.getElementById("gate-phone").value.replace(/\D/g, "");
        const passcode = document.getElementById("gate-passcode").value.trim().toUpperCase();
        const submitBtn = document.getElementById("gate-submit-btn");

        if (name.length < 2) {
          showModalAlert("Please enter your full name.", "err", false);
          return;
        }
        if (phone.length !== 10) {
          showModalAlert("Please enter a valid 10-digit mobile number.", "err", false);
          return;
        }
        if (!/^TMA-[A-Z0-9]{3,10}$/.test(passcode)) {
          showModalAlert("Please enter a valid Student Passcode in TMA-XXXX format (e.g., TMA-DEMO).", "err", false);
          return;
        }

        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Verifying Passcode…"; }
        const check = await verifyPasscode(name, phone, passcode, currentModalTest);
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Verify & Start Test"; }

        if (!check.ok) {
          showModalAlert(check.message, "err", check.isDemo);
          return;
        }

        closePasscodeModal();
        startTestRunner(currentModalTest, { name: name, phone: phone, passcode: check.passcode, mode: check.mode });
      });
    }
  }

  // =========================================================================
  // 6. INTERACTIVE TEST RUNNER + COUNTDOWN TIMER + AUTO-SUBMIT
  // =========================================================================
  function formatTime(sec) {
    const s = Math.max(0, sec);
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(rem).padStart(2, "0");
    return hrs > 0 ? (hrs + ":" + mm + ":" + ss) : (mm + ":" + ss);
  }

  function startTestRunner(test, student) {
    const paper = getPaper(test.id);
    if (!paper) {
      renderPaperComingSoon(test);
      return;
    }
    const questions = paper.partA;
    const subjectiveItems = paper.partB;
    const marksInfo = paperPartMarks(paper, test);
    const totalSec = test.durationMin * 60;

    runnerState = {
      test: test,
      student: student,
      paper: paper,
      questions: questions,
      subjectiveItems: subjectiveItems,
      marksInfo: marksInfo,
      answers: new Array(questions.length).fill(null),
      currentIdx: 0,
      totalSec: totalSec,
      remainingSec: totalSec,
      startedAt: Date.now(),
      submitted: false,
      timerId: null,
      view: "A",
      files: [],
      partAScore: null,
      uploadNote: "",
      lastAuto: false,
      lastSyncNote: "",
    };

    const wrap = document.getElementById("pts-runner-wrap");
    if (wrap) {
      wrap.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }

    const barTitle = document.getElementById("pts-runner-title");
    const barStudent = document.getElementById("pts-runner-student");
    if (barTitle) barTitle.textContent = "Test " + String(test.num).padStart(2, "0") + ": " + test.title + " (" + test.marks + " Marks)";
    if (barStudent) barStudent.textContent = student.name + " • " + student.passcode;

    runnerState.qOrder = window.TMAAntiShare ? window.TMAAntiShare.order(student.passcode, test.id, questions.length) : null;
    if (window.TMAAntiShare) window.TMAAntiShare.start(student);

    renderRunnerQuestion();
    updateTimerDisplay();

    runnerState.timerId = setInterval(function () {
      if (!runnerState || runnerState.submitted) return;
      runnerState.remainingSec -= 1;
      updateTimerDisplay();
      if (runnerState.remainingSec <= 0) {
        submitActiveTest(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    if (!runnerState) return;
    const el = document.getElementById("pts-runner-timer");
    if (!el) return;
    el.textContent = "⏱ " + formatTime(runnerState.remainingSec);
    el.classList.toggle("warn", runnerState.remainingSec <= 300);
  }


  function partSwitcherHtml() {
    const view = runnerState.view;
    const m = runnerState.marksInfo || { objMarks: 10, subjMarks: 30, totalMarks: 40 };
    return '<p class="pts-syllabus-badge">Strictly CBSE 2026–27 Rationalised Syllabus • Official Section A–E Pattern (50% Competency Focus)</p>' +
      '<div class="pts-part-tabs" role="tablist" aria-label="Test parts">' +
      '<button type="button" class="pts-part-tab' + (view === "A" ? " active" : "") + '" data-part="A">Part A — Objective (' + m.objMarks + ' Marks)</button>' +
      '<button type="button" class="pts-part-tab' + (view === "B" ? " active" : "") + '" data-part="B">Part B — Subjective (' + m.subjMarks + ' Marks)</button>' +
      '</div>';
  }

  function bindPartTabs(body) {
    body.querySelectorAll("[data-part]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.view = btn.getAttribute("data-part");
        if (runnerState.view === "B") renderSubjectivePart();
        else renderRunnerQuestion();
      });
    });
  }

  function paperButtonHtml(test) {
    if (!test.paperPdfUrl) return "";
    return '<p class="pts-paper-dl"><a class="btn btn-navy" href="' + escapeHtml(test.paperPdfUrl) + '" download>Download Question Paper (PDF)</a></p>';
  }

  function formatBytes(n) {
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(2) + " MB";
  }

  function currentPartAScore() {
    if (!runnerState) return 0;
    if (runnerState.partAScore !== null) return runnerState.partAScore;
    let correct = 0;
    runnerState.questions.forEach(function (q, idx) {
      if (runnerState.answers[idx] === q.ans) correct += 1;
    });
    return correct;
  }

  function handwrittenWhatsAppHref() {
    const student = runnerState.student;
    const test = runnerState.test;
    const scoreText = runnerState.submitted
      ? (currentPartAScore() + " / " + (runnerState.marksInfo ? runnerState.marksInfo.objMarks : 10))
      : (currentPartAScore() + " / " + (runnerState.marksInfo ? runnerState.marksInfo.objMarks : 10) + " (Part A not submitted yet)");
    const msg = [
      "Hello Sir, I am sending my handwritten copy for the Class 10 CBSE Board Paid Test Series.",
      "",
      "Student Name: " + student.name,
      "Passcode: " + student.passcode,
      "Test: " + test.title,
      "Part A Objective Score: " + scoreText,
      "",
      "I am attaching clear photos / PDF of my handwritten answer copy in this chat."
    ].join("\n");
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function copyWidgetHtml() {
    const files = runnerState.files || [];
    let list = "";
    if (files.length) {
      list = '<ul class="pts-file-list">';
      files.forEach(function (item, idx) {
        const thumb = item.preview
          ? '<img src="' + item.preview + '" alt="">'
          : '<span class="pts-file-pdf">PDF</span>';
        list += '<li>' + thumb +
          '<span class="pts-file-meta"><strong>' + escapeHtml(item.name) + '</strong><span>' + formatBytes(item.size) + '</span></span>' +
          '<button type="button" class="pts-file-remove" data-remove-file="' + idx + '" aria-label="Remove ' + escapeHtml(item.name) + '">×</button></li>';
      });
      list += "</ul>";
    } else {
      list = '<p class="pts-file-empty">No file selected yet.</p>';
    }
    const note = runnerState.uploadNote
      ? '<p class="pts-alert info" id="pts-upload-status">' + escapeHtml(runnerState.uploadNote) + '</p>'
      : '<p class="pts-alert info hidden" id="pts-upload-status"></p>';
    return '<div class="pts-copy-widget" id="pts-copy-widget">' +
      '<h3>Handwritten Copy Submission</h3>' +
      '<p class="pts-copy-help">Upload clear photos or a PDF of your handwritten copy. You can also send the same copy on WhatsApp.</p>' +
      '<label class="pts-file-pick">Choose photos / PDF<input id="pts-copy-input" type="file" accept=".pdf,image/jpeg,image/png,image/webp" multiple></label>' +
      list +
      '<div class="pts-copy-actions">' +
      '<button type="button" class="btn btn-navy" id="pts-upload-copy">Upload Handwritten Copy</button>' +
      '<a class="btn btn-wa" id="pts-wa-copy" href="' + handwrittenWhatsAppHref() + '" target="_blank" rel="noopener">Send Handwritten Copy on WhatsApp (96533 18038)</a>' +
      '</div>' + note +
      '</div>';
  }

  function bindCopyWidget(body) {
    const input = body.querySelector("#pts-copy-input");
    if (input) {
      input.addEventListener("change", function () {
        const chosen = Array.from(input.files || []);
        const problems = [];
        chosen.forEach(function (file) {
          const typeOk = ALLOWED_COPY_TYPES.indexOf(file.type) !== -1 || /\.(pdf|jpe?g|png|webp)$/i.test(file.name);
          if (!typeOk) {
            problems.push(file.name + " is not a PDF, JPG, PNG or WEBP file.");
            return;
          }
          if (file.size > MAX_COPY_FILE_BYTES) {
            problems.push(file.name + " is larger than 5 MB.");
            return;
          }
          if (runnerState.files.length >= MAX_COPY_FILES) {
            problems.push("You can upload up to " + MAX_COPY_FILES + " files.");
            return;
          }
          const preview = file.type.indexOf("image/") === 0 ? URL.createObjectURL(file) : "";
          runnerState.files.push({ file: file, name: file.name, size: file.size, type: file.type, preview: preview });
        });
        runnerState.uploadNote = problems.join(" ");
        refreshCopyHost();
      });
    }
    body.querySelectorAll("[data-remove-file]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-remove-file"));
        const item = runnerState.files[idx];
        if (item && item.preview) URL.revokeObjectURL(item.preview);
        runnerState.files.splice(idx, 1);
        runnerState.uploadNote = "";
        refreshCopyHost();
      });
    });
    const uploadBtn = body.querySelector("#pts-upload-copy");
    if (uploadBtn) uploadBtn.addEventListener("click", uploadHandwrittenCopy);
  }

  function refreshCopyHost() {
    if (!runnerState) return;
    if (runnerState.submitted) renderResultScreen(runnerState.lastAuto, runnerState.lastSyncNote);
    else if (runnerState.view === "B") renderSubjectivePart();
    else renderRunnerQuestion();
  }

  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const result = String(reader.result || "");
        const comma = result.indexOf(",");
        resolve(comma >= 0 ? result.slice(comma + 1) : result);
      };
      reader.onerror = function () { reject(new Error("Could not read " + file.name)); };
      reader.readAsDataURL(file);
    });
  }

  async function uploadHandwrittenCopy() {
    if (!runnerState) return;
    if (!runnerState.files.length) {
      runnerState.uploadNote = "Please choose at least one photo or PDF of your handwritten copy.";
      refreshCopyHost();
      return;
    }
    if (!APPS_SCRIPT_URL || runnerState.student.mode === "demo") {
      runnerState.uploadNote = "Online copy upload is not connected yet. Please use the Send Handwritten Copy on WhatsApp (96533 18038) button below and attach your photos or PDF in that chat.";
      refreshCopyHost();
      return;
    }
    runnerState.uploadNote = "Uploading handwritten copy…";
    refreshCopyHost();
    try {
      const files = [];
      for (const item of runnerState.files) {
        files.push({
          name: item.name,
          mimeType: item.type || "application/octet-stream",
          data: await fileToBase64(item.file),
        });
      }
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "upload_copy",
          passcode: runnerState.student.passcode,
          studentName: runnerState.student.name,
          phone: runnerState.student.phone,
          testId: runnerState.test.id,
          testTitle: runnerState.test.title,
          files: files,
        }),
      });
      const data = await res.json();
      runnerState.uploadNote = data.ok
        ? "Handwritten copy uploaded successfully. It has been saved for CBSE step-marking."
        : (data.message || "Upload failed. Please send the copy on WhatsApp 96533 18038.");
    } catch (e) {
      runnerState.uploadNote = "Could not upload the copy. Please send it on WhatsApp 96533 18038.";
    }
    refreshCopyHost();
  }

  function subjectiveQuestionsOnly(showMarking) {
    const items = (runnerState && runnerState.subjectiveItems) || [];
    if (!items.length) {
      return '<p class="pts-alert info">Paper jald aayega — Subjective questions for this test are coming soon.</p>';
    }
    let html = "";
    let lastSection = "";
    let qno = 0;
    items.forEach(function (item) {
      if (item.section !== lastSection) {
        const group = items.filter(function (x) { return x.section === item.section; });
        const total = group.reduce(function (sum, x) { return sum + x.marks; }, 0);
        html += '<h3 class="pts-sec-title">' + escapeHtml(item.sectionTitle) + ' — ' + group.length + ' question' + (group.length === 1 ? "" : "s") + ' • ' + total + ' Marks</h3>';
        lastSection = item.section;
      }
      qno += 1;
      html += '<article class="pts-subj-q"><div class="pts-subj-meta"><span>Q' + qno + '</span><span>' + item.marks + ' Marks</span></div>';
      if (item.caseText) html += '<p class="pts-case">' + escapeHtml(item.caseText) + '</p>';
      if (item.q) html += '<p style="white-space:pre-line">' + escapeHtml(item.q) + '</p>';
      if (item.orQ) html += '<p class="pts-or">OR</p><p style="white-space:pre-line">' + escapeHtml(item.orQ) + '</p>';
      if (item.parts) {
        item.parts.forEach(function (part) {
          html += '<p><strong>' + escapeHtml(part.label) + '</strong> ' + escapeHtml(part.q) + ' <em>(' + part.marks + ' Mark' + (part.marks === 1 ? "" : "s") + ')</em></p>';
          if (part.orQ) html += '<p class="pts-or">OR</p><p>' + escapeHtml(part.orQ) + ' <em>(' + part.marks + ' Marks)</em></p>';
        });
      }
      if (showMarking && item.markingPoints) {
        html += '<details class="pts-model-ans"><summary>View CBSE Marking Points</summary><p>' + escapeHtml(item.markingPoints) + '</p></details>';
      }
      html += '</article>';
    });
    return html;
  }

  function renderSubjectivePart() {
    if (!runnerState || runnerState.submitted) return;
    const body = document.getElementById("pts-runner-content");
    if (!body) return;
    runnerState.view = "B";
    body.innerHTML = partSwitcherHtml() +
      '<div class="pts-subjective">' +
      '<div class="pts-part-head"><h2>Part B — Subjective (Written Questions — ' + runnerState.marksInfo.subjMarks + ' Marks)</h2>' +
      '<p>Handwritten copy submission • Total Test = ' + runnerState.marksInfo.totalMarks + ' Marks (Part A ' + runnerState.marksInfo.objMarks + ' + Part B ' + runnerState.marksInfo.subjMarks + ')</p></div>' +
      paperButtonHtml(runnerState.test) +
      '<p class="pts-write-note">Write answers neatly on notebook pages with your Name, Phone &amp; Passcode on Page 1, then upload clear photos / PDF of your handwritten copy below for CBSE step-marking.</p>' +
      subjectiveQuestionsOnly() +
      copyWidgetHtml() +
      '<div class="pts-qactions"><button type="button" class="btn btn-locked" data-part="A">← Back to Part A</button>' +
      '<button type="button" class="btn btn-gold" id="pts-submit-test">Submit Test</button></div>' +
      '</div>';
    bindPartTabs(body);
    bindCopyWidget(body);
    const subBtn = document.getElementById("pts-submit-test");
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
  }

  function renderRunnerQuestion() {
    if (!runnerState || runnerState.submitted) return;
    const body = document.getElementById("pts-runner-content");
    if (!body) return;
    runnerState.view = "A";

    const questions = runnerState.questions;
    const answers = runnerState.answers;
    const currentIdx = runnerState.currentIdx; // display position (per-student shuffled order)
    // qOrder[displayPos] = original question index; answers[] stays in ORIGINAL order for scoring/Answers_JSON.
    const qOrder = runnerState.qOrder && runnerState.qOrder.length === questions.length
      ? runnerState.qOrder : questions.map(function (_, i) { return i; });
    const origIdx = qOrder[currentIdx];
    const q = questions[origIdx];
    const answeredCount = answers.filter(function (a) { return a !== null; }).length;
    const keys = ["A", "B", "C", "D"];

    let navHtml = '<div class="pts-qnav" aria-label="Question navigator">';
    qOrder.forEach(function (oi, idx) {
      const cls = idx === currentIdx ? "current" : answers[oi] !== null ? "answered" : "";
      navHtml += '<button type="button" class="pts-qpill ' + cls + '" data-goto="' + idx + '">' + (idx + 1) + '</button>';
    });
    navHtml += '</div>';

    let optsHtml = '<div class="pts-qopts">';
    q.opts.forEach(function (optText, i) {
      const sel = answers[origIdx] === i ? "selected" : "";
      optsHtml += '<button type="button" class="pts-opt ' + sel + '" data-pick="' + i + '">' +
        '<span class="pts-opt-key">' + keys[i] + '</span>' +
        '<span>' + escapeHtml(optText) + '</span></button>';
    });
    optsHtml += '</div>';

    body.innerHTML =
      partSwitcherHtml() +
      '<div class="pts-part-head"><h2>Part A — Section A (Online, ' + runnerState.marksInfo.objMarks + ' Marks)</h2><p>' + (runnerState.marksInfo.objMarks - 2) + ' MCQs × 1 Mark + 2 Assertion–Reason MCQs × 1 Mark = ' + runnerState.marksInfo.objMarks + ' Marks • Instant auto-scoring</p></div>' +
      paperButtonHtml(runnerState.test) +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:.8rem;font-size:.9rem;color:var(--muted)">' +
      '<span>Question <strong>' + (currentIdx + 1) + '</strong> of ' + questions.length + '</span>' +
      '<span>Answered: <strong>' + answeredCount + '/' + questions.length + '</strong> • 1 Mark each' + (q.kind === "ar" ? " • Assertion–Reason" : "") + '</span></div>' +
      navHtml +
      '<div class="pts-qcard"><h3 style="margin:0;font-size:1.12rem;color:var(--navy-dark);white-space:pre-line">Q' + (currentIdx + 1) + '. ' + escapeHtml(q.q) + '</h3>' + optsHtml + '</div>' +
      '<div class="pts-qactions">' +
      '<button type="button" class="btn btn-locked" id="pts-prev-q" ' + (currentIdx === 0 ? "disabled" : "") + '>← Previous</button>' +
      '<div style="display:flex;gap:.6rem;flex-wrap:wrap">' +
      (currentIdx < questions.length - 1 ? '<button type="button" class="btn btn-navy" id="pts-next-q">Next Question →</button>' : '<button type="button" class="btn btn-navy" data-part="B">Go to Part B — Subjective →</button>') +
      '<button type="button" class="btn btn-gold" id="pts-submit-test">Submit Test</button></div></div>';

    bindPartTabs(body);
    body.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        runnerState.currentIdx = Number(b.getAttribute("data-goto"));
        renderRunnerQuestion();
      });
    });
    body.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        const qo = runnerState.qOrder && runnerState.qOrder.length === runnerState.questions.length ? runnerState.qOrder : null;
        runnerState.answers[qo ? qo[runnerState.currentIdx] : runnerState.currentIdx] = Number(b.getAttribute("data-pick"));
        renderRunnerQuestion();
      });
    });
    const prevBtn = document.getElementById("pts-prev-q");
    const nextBtn = document.getElementById("pts-next-q");
    const subBtn = document.getElementById("pts-submit-test");
    if (prevBtn) prevBtn.addEventListener("click", function () { runnerState.currentIdx -= 1; renderRunnerQuestion(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { runnerState.currentIdx += 1; renderRunnerQuestion(); });
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
  }

  async function submitActiveTest(isAuto) {
    if (!runnerState || runnerState.submitted) return;
    runnerState.submitted = true;
    if (window.TMAAntiShare) window.TMAAntiShare.submitted();
    if (runnerState.timerId) clearInterval(runnerState.timerId);

    const test = runnerState.test;
    const student = runnerState.student;
    const questions = runnerState.questions;
    const answers = runnerState.answers;
    const startedAt = runnerState.startedAt;

    let correct = 0;
    questions.forEach(function (q, idx) {
      if (answers[idx] === q.ans) correct += 1;
    });
    const score = correct; // Part A: 1 mark each = 10 marks
    runnerState.partAScore = score;
    runnerState.lastAuto = isAuto;
    const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const pct = Math.round((score / questions.length) * 100);

    saveLocalAttempt(student.passcode, test.id, {
      timestamp: new Date().toISOString(),
      score: score,
      maxScore: questions.length,
      timeTakenSec: timeTakenSec,
    });

    let syncNote = student.mode === "demo"
      ? "Demo submission recorded locally (1-attempt lock active for this passcode)."
      : "Submitting score to The Momentum Academy sheet…";

    if (APPS_SCRIPT_URL && student.mode === "live") {
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "submit",
            passcode: student.passcode,
            studentName: student.name,
            phone: student.phone,
            testId: test.id,
            testTitle: test.title,
            score: score,
            maxScore: questions.length,
            timeTakenSec: timeTakenSec,
            answersJson: JSON.stringify(answers),
            tabSwitches: window.TMAAntiShare ? window.TMAAntiShare.tabSwitches() : 0,
          }),
        });
        const data = await res.json();
        syncNote = data.ok
          ? "Score & answers recorded in The Momentum Academy official sheet. This test is now locked for your passcode."
          : (data.message || "Recorded locally; please share screenshot on WhatsApp 96533 18038 if needed.");
      } catch (e) {
        syncNote = "Could not sync to sheet due to network error. Please share a screenshot of this result on WhatsApp 96533 18038.";
      }
    }

    const keys = ["A", "B", "C", "D"];
    let reviewHtml = "";
    questions.forEach(function (q, idx) {
      const picked = answers[idx];
      const isRight = picked === q.ans;
      reviewHtml += '<div class="pts-review-item ' + (isRight ? "ok" : "bad") + '">' +
        '<p style="margin:0 0 .35rem;font-weight:700;color:var(--navy-dark)">Q' + (idx + 1) + '. ' + escapeHtml(q.q) + '</p>' +
        '<p style="margin:0 0 .25rem;font-size:.9rem">Your Answer: <strong>' +
        (picked === null ? "Not Attempted" : keys[picked] + ". " + escapeHtml(q.opts[picked])) + '</strong>' +
        (isRight ? " ✅" : ' ❌ • Correct: <strong>' + keys[q.ans] + '. ' + escapeHtml(q.opts[q.ans]) + '</strong>') +
        '</p><p style="margin:0;font-size:.86rem;color:var(--muted)"><em>Solution:</em> ' + escapeHtml(q.exp) + '</p></div>';
    });


    runnerState.lastSyncNote = syncNote;
    renderResultScreen(isAuto, syncNote);
  }

  function renderResultScreen(isAuto, syncNote) {
    if (!runnerState) return;
    const test = runnerState.test;
    const student = runnerState.student;
    const questions = runnerState.questions;
    const answers = runnerState.answers;
    const score = runnerState.partAScore === null ? 0 : runnerState.partAScore;
    let correct = 0;
    questions.forEach(function (q, idx) {
      if (answers[idx] === q.ans) correct += 1;
    });
    const pct = Math.round((score / questions.length) * 100);
    const timeTakenSec = Math.max(1, Math.round((Date.now() - runnerState.startedAt) / 1000));

    const keys = ["A", "B", "C", "D"];
    let reviewHtml = "";
    questions.forEach(function (q, idx) {
      const picked = answers[idx];
      const isRight = picked === q.ans;
      reviewHtml += '<div class="pts-review-item ' + (isRight ? "ok" : "bad") + '">' +
        '<p style="margin:0 0 .35rem;font-weight:700;color:var(--navy-dark)">Q' + (idx + 1) + '. ' + escapeHtml(q.q) + '</p>' +
        '<p style="margin:0 0 .25rem;font-size:.9rem">Your Answer: <strong>' +
        (picked === null ? "Not Attempted" : keys[picked] + ". " + escapeHtml(q.opts[picked])) + '</strong>' +
        (isRight ? " ✅" : ' ❌ • Correct: <strong>' + keys[q.ans] + '. ' + escapeHtml(q.opts[q.ans]) + '</strong>') +
        '</p><p style="margin:0;font-size:.86rem;color:var(--muted)"><em>Solution:</em> ' + escapeHtml(q.exp) + '</p></div>';
    });

    const waShareText = "Hello Sir, I completed " + test.title + " (" + student.passcode + "). Name: " + student.name + ", Part A Objective Score: " + score + "/10.";
    const body = document.getElementById("pts-runner-content");
    if (body) {
      body.innerHTML =
        '<div class="pts-result-card">' +
        '<span class="pts-status live">' + (isAuto ? "Time Up — Auto-Submitted" : "Test Submitted") + '</span>' +
        '<h2 style="margin-top:.7rem">' + escapeHtml(test.title) + ' — Result</h2>' +
        '<div class="pts-score-big">' + score + ' / ' + questions.length + '</div>' +
        '<p style="font-size:1rem;color:var(--navy);font-weight:600;margin-bottom:.4rem">Part A Objective Score • ' + pct + '% • ' + correct + ' of ' + questions.length + ' Correct • Time Taken: ' + formatTime(timeTakenSec) + '</p>' +
        '<p style="margin:.4rem 0 0;color:var(--muted)">Part B Subjective (' + runnerState.marksInfo.subjMarks + ' Marks) is checked from your handwritten copy with CBSE step-marking. Total Test = ' + runnerState.marksInfo.totalMarks + ' Marks.</p>' +
        '<p class="pts-alert info" style="max-width:600px;margin:.9rem auto">' + escapeHtml(syncNote || "") + '</p>' +
        '<div style="display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap;margin-top:1.1rem">' +
        '<button type="button" class="btn btn-navy" id="pts-close-runner">Back to 21-Test Dashboard</button>' +
        '<a class="btn btn-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waShareText) + '" target="_blank" rel="noopener">Share Score on WhatsApp</a>' +
        '</div></div>' +
        '<div class="pts-subjective">' +
        '<h2 style="margin-top:1.2rem">Part B — Subjective Questions (' + runnerState.marksInfo.subjMarks + ' Marks)</h2>' +
        '<p class="pts-write-note">Write answers neatly on notebook pages with your Name, Phone &amp; Passcode on Page 1, then upload clear photos / PDF of your handwritten copy below for CBSE step-marking. Expand "View CBSE Marking Points" below each question to self-check key steps.</p>' +
        subjectiveQuestionsOnly(true) +
        copyWidgetHtml() +
        '</div>' +
        '<h3 style="margin:1.4rem 0 .9rem">Part A — Question-wise Answer Review</h3>' + reviewHtml;

      const closeBtn = document.getElementById("pts-close-runner");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          const wrap = document.getElementById("pts-runner-wrap");
          if (wrap) wrap.classList.add("hidden");
          document.body.style.overflow = "";
          runnerState = null;
          if (window.TMAAntiShare) window.TMAAntiShare.stop();
        });
      }
      bindCopyWidget(body);
    }
  }

  // =========================================================================
  // 7. INIT
  // =========================================================================

  function initUpiCopy() {
    const btn = document.getElementById("upi-copy-btn");
    const valueEl = document.getElementById("upi-id-value");
    if (!btn || !valueEl) return;
    btn.addEventListener("click", async function () {
      const text = valueEl.textContent.trim();
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (e) {}
      if (!ok) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
      }
      btn.textContent = ok ? "Copied!" : "Copy failed";
      btn.classList.toggle("copied", ok);
      setTimeout(function () {
        btn.textContent = "Copy";
        btn.classList.remove("copied");
      }, 1800);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initUpiCopy();
    initTabs();
    renderDashboard();
    initRegistrationForm();
    initPasscodeModal();
  });
})();