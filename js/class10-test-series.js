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

    // Resume an unfinished attempt by the same passcode + test (reload / phone back button / browser closed).
    const saved = loadProgress(student.passcode, test.id);
    let resumed = false;
    if (saved && Array.isArray(saved.answers) && saved.answers.length === questions.length && saved.startedAt > 0) {
      runnerState.answers = saved.answers.map(function (a) { return (a === null || a === undefined) ? null : Number(a); });
      runnerState.startedAt = saved.startedAt;
      runnerState.currentIdx = Math.min(Math.max(0, Number(saved.currentIdx) || 0), questions.length - 1);
      runnerState.remainingSec = totalSec - Math.floor((Date.now() - saved.startedAt) / 1000);
      resumed = true;
    }
    if (resumed && saved.view === "B") renderSubjectivePart();
    else renderRunnerQuestion();
    if (resumed) {
      runnerState.uploadNote = "Aapka pichhla test wahin se phir shuru ho gaya hai jahan chhoda tha. Answers safe hain.";
      const st = document.getElementById("pts-upload-status");
      if (runnerState.view !== "B") {
        const body = document.getElementById("pts-runner-content");
        if (body) body.insertAdjacentHTML("afterbegin", '<p class="pts-alert info">Aapka pichhla test wahin se phir shuru ho gaya hai jahan chhoda tha. Answers safe hain.</p>');
      } else {
        setUploadNote(runnerState.uploadNote, "info");
      }
    }
    restoreCopyFiles(runnerState);
    saveProgress();
    updateTimerDisplay();
    if (runnerState.remainingSec <= 0) {
      submitActiveTest(true);
      return;
    }

    runnerState.timerId = setInterval(function () {
      if (!runnerState || runnerState.submitted) return;
      // Wall-clock based, so time spent with the phone locked / camera open is counted correctly.
      runnerState.remainingSec = runnerState.totalSec - Math.floor((Date.now() - runnerState.startedAt) / 1000);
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

  // ---------------------------------------------------------------------------
  // Part B handwritten copy upload (fixed 2 Jan 2027):
  //  - photos are compressed on the phone (max 1600 px, JPEG ~0.7) before upload,
  //    so 5-10 MB camera photos are accepted; HEIC is accepted when the phone can read it
  //  - photos upload ONE PER REQUEST to upload_copy (live v7 backend), with progress,
  //    automatic retries and a manual "Dobara upload karein" retry
  //  - Submit Test (and timer auto-submit) saves the score FIRST, then uploads pending photos;
  //    a failed photo never blocks the result, and photos can still be uploaded on the result screen
  //  - answers, timer start and chosen photos are kept on the phone, so a reload can resume
  //  - no WhatsApp step: everything is uploaded on this page
  // ---------------------------------------------------------------------------
  const MAX_COPY_FILE_BYTES = 5 * 1024 * 1024; // backend v7 limit per file (after compression)
  const MAX_COPY_FILES = 8;
  const COPY_IMG_MAX_SIDE = 1600;
  const COPY_IMG_QUALITY = 0.72;
  const COPY_UPLOAD_TRIES = 3;
  const COPY_UPLOAD_TIMEOUT_MS = 90000;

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

  function isPdfFile(file) {
    return file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
  }
  function isImageFile(file) {
    if (isPdfFile(file)) return false;
    if (/^image\//i.test(file.type || "")) return true;
    return /\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i.test(file.name || "") || !file.type;
  }

  function copyStatusText(item) {
    if (item.status === "done") return "Upload ho gayi ✓";
    if (item.status === "uploading") return "Upload ho rahi hai…";
    if (item.status === "failed") return "Upload nahi hui" + (item.error ? " (" + item.error + ")" : "");
    return "Abhi upload nahi hui";
  }

  function copyWidgetHtml() {
    const files = runnerState.files || [];
    const busy = Boolean(runnerState.uploading || runnerState.submitting);
    let list = "";
    if (files.length) {
      list = '<ul class="pts-file-list">';
      files.forEach(function (item, idx) {
        const thumb = item.preview
          ? '<img src="' + item.preview + '" alt="">'
          : '<span class="pts-file-pdf">PDF</span>';
        const sizeText = item.uploadSize && item.kind !== "pdf" ? formatBytes(item.uploadSize) + " (photo chhoti karke)" : formatBytes(item.size);
        const color = item.status === "done" ? "#15803d" : item.status === "failed" ? "#b91c1c" : "#475569";
        list += '<li>' + thumb +
          '<span class="pts-file-meta"><strong>' + escapeHtml(item.name) + '</strong><span>' + sizeText + '</span>' +
          '<span style="font-size:.82rem;font-weight:700;color:' + color + '">' + escapeHtml(copyStatusText(item)) + '</span></span>' +
          (item.status === "done" || busy ? "" : '<button type="button" class="pts-file-remove" data-remove-file="' + idx + '" aria-label="Remove ' + escapeHtml(item.name) + '">×</button>') +
          '</li>';
      });
      list += "</ul>";
    } else {
      list = '<p class="pts-file-empty">Abhi koi photo nahi chuni gayi hai.</p>';
    }
    const pending = files.filter(function (f) { return f.status !== "done"; }).length;
    const failed = files.filter(function (f) { return f.status === "failed"; }).length;
    const note = runnerState.uploadNote
      ? '<p class="pts-alert ' + (runnerState.uploadNoteType || "info") + '" id="pts-upload-status">' + escapeHtml(runnerState.uploadNote) + '</p>'
      : '<p class="pts-alert info hidden" id="pts-upload-status"></p>';
    let uploadLabel = "Copy Upload Karein";
    if (runnerState.uploading) uploadLabel = "Upload ho raha hai…";
    else if (files.length && !pending) uploadLabel = "Saari photos upload ho gayi ✓";
    else if (failed) uploadLabel = "Dobara upload karein (Retry)";
    const uploadDisabled = busy || (files.length > 0 && pending === 0);
    return '<div class="pts-copy-widget" id="pts-copy-widget">' +
      '<h3>Part B — Handwritten Copy Upload</h3>' +
      '<p class="pts-copy-help">Apni handwritten copy ki saaf photos yahin upload kijiye (ek saath kai photos chun sakte hain, maximum ' + MAX_COPY_FILES + '). ' +
      'Badi camera photo bhi chalega — page use apne aap chhota kar deta hai. Pehle page par apna Name, Phone aur Passcode likhiye. ' +
      '<strong>WhatsApp par kuch bhejne ki zarurat nahi hai.</strong></p>' +
      '<label class="pts-file-pick" style="display:flex;flex-direction:column;align-items:stretch;box-sizing:border-box;width:100%;max-width:640px;min-width:0">📷 Copy ki photos / PDF chuniye<input id="pts-copy-input" style="box-sizing:border-box;width:100%;max-width:100%;min-width:0" type="file" accept="image/*,.heic,.heif,.pdf,application/pdf" multiple' + (busy ? " disabled" : "") + '></label>' +
      list +
      '<div class="pts-copy-actions">' +
      '<button type="button" class="btn btn-navy" id="pts-upload-copy"' + (uploadDisabled ? " disabled" : "") + '>' + uploadLabel + '</button>' +
      '</div>' + note +
      '</div>';
  }

  function setUploadNote(msg, type) {
    if (!runnerState) return;
    runnerState.uploadNote = msg || "";
    runnerState.uploadNoteType = type || "info";
    const el = document.getElementById("pts-upload-status");
    if (el) {
      el.textContent = runnerState.uploadNote;
      el.className = "pts-alert " + runnerState.uploadNoteType + (runnerState.uploadNote ? "" : " hidden");
    }
  }

  function bindCopyWidget(body) {
    const input = body.querySelector("#pts-copy-input");
    if (input) {
      input.addEventListener("change", function () {
        const chosen = Array.from(input.files || []);
        const problems = [];
        chosen.forEach(function (file) {
          if (runnerState.files.length >= MAX_COPY_FILES) {
            problems.push("Ek test mein maximum " + MAX_COPY_FILES + " photos / files upload ho sakti hain.");
            return;
          }
          if (isPdfFile(file)) {
            if (file.size > MAX_COPY_FILE_BYTES) {
              problems.push(file.name + " PDF 5 MB se badi hai. PDF ki jagah copy ki photos chuniye.");
              return;
            }
            runnerState.files.push({ file: file, name: file.name, size: file.size, type: "application/pdf", kind: "pdf", preview: "", status: "pending" });
            return;
          }
          if (!isImageFile(file)) {
            problems.push(file.name + " photo ya PDF nahi hai. Kripya copy ki photo chuniye.");
            return;
          }
          let preview = "";
          try { preview = URL.createObjectURL(file); } catch (e) {}
          runnerState.files.push({ file: file, name: file.name, size: file.size, type: file.type || "", kind: "image", preview: preview, status: "pending" });
        });
        runnerState.uploadNote = problems.join(" ");
        runnerState.uploadNoteType = problems.length ? "err" : "info";
        if (!problems.length && chosen.length) {
          runnerState.uploadNote = runnerState.submitted
            ? "Photo chun li gayi. Ab \"Copy Upload Karein\" dabaiye."
            : "Photo chun li gayi. \"Copy Upload Karein\" dabakar abhi upload kar sakte hain, ya \"Submit Test\" dabane par ye apne aap upload ho jayegi.";
        }
        saveCopyFiles();
        refreshCopyHost();
      });
    }
    body.querySelectorAll("[data-remove-file]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (runnerState.uploading || runnerState.submitting) return;
        const idx = Number(btn.getAttribute("data-remove-file"));
        const item = runnerState.files[idx];
        if (!item || item.status === "done") return;
        if (item.preview && item.preview.indexOf("blob:") === 0) URL.revokeObjectURL(item.preview);
        runnerState.files.splice(idx, 1);
        setUploadNote("", "info");
        saveCopyFiles();
        refreshCopyHost();
      });
    });
    const uploadBtn = body.querySelector("#pts-upload-copy");
    if (uploadBtn) uploadBtn.addEventListener("click", function () { uploadHandwrittenCopy(); });
  }

  function refreshCopyHost() {
    if (!runnerState) return;
    if (runnerState.submitted) renderResultScreen(runnerState.lastAuto, runnerState.lastSyncNote);
    else if (runnerState.view === "B") renderSubjectivePart();
    else renderRunnerQuestion();
  }

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const result = String(reader.result || "");
        const comma = result.indexOf(",");
        resolve(comma >= 0 ? result.slice(comma + 1) : result);
      };
      reader.onerror = function () { reject(new Error("read")); };
      reader.readAsDataURL(blob);
    });
  }

  function loadImageElement(file) {
    return new Promise(function (resolve, reject) {
      let url = "";
      try { url = URL.createObjectURL(file); } catch (e) { reject(new Error("img")); return; }
      const img = new Image();
      img.onload = function () { resolve({ src: img, w: img.naturalWidth, h: img.naturalHeight, done: function () { URL.revokeObjectURL(url); } }); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("img")); };
      img.src = url;
    });
  }

  async function decodeImage(file) {
    if (window.createImageBitmap) {
      try {
        const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
        return { src: bmp, w: bmp.width, h: bmp.height, done: function () { if (bmp.close) bmp.close(); } };
      } catch (e) { /* fall back */ }
      try {
        const bmp2 = await createImageBitmap(file);
        return { src: bmp2, w: bmp2.width, h: bmp2.height, done: function () { if (bmp2.close) bmp2.close(); } };
      } catch (e) { /* fall back */ }
    }
    return loadImageElement(file);
  }

  function canvasToJpegBlob(canvas, quality) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) canvas.toBlob(function (b) { resolve(b); }, "image/jpeg", quality);
      else {
        try {
          const d = canvas.toDataURL("image/jpeg", quality);
          const bin = atob(d.split(",")[1]);
          const arr = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          resolve(new Blob([arr], { type: "image/jpeg" }));
        } catch (e) { resolve(null); }
      }
    });
  }

  /** Resize to max 1600 px and re-encode as JPEG (~0.7). Returns { blob, name, mimeType } or throws. */
  async function prepareCopyItem(item, pageNo) {
    if (item.kind === "pdf") {
      return { blob: item.file, name: item.name || "copy.pdf", mimeType: "application/pdf" };
    }
    let decoded = null;
    try {
      decoded = await decodeImage(item.file);
    } catch (e) {
      decoded = null;
    }
    if (decoded && decoded.w && decoded.h) {
      try {
        let w = decoded.w, h = decoded.h;
        const r = Math.min(1, COPY_IMG_MAX_SIDE / Math.max(w, h));
        w = Math.max(1, Math.round(w * r));
        h = Math.max(1, Math.round(h * r));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(decoded.src, 0, 0, w, h);
        let blob = await canvasToJpegBlob(canvas, COPY_IMG_QUALITY);
        if (blob && blob.size > 1.5 * 1024 * 1024) blob = await canvasToJpegBlob(canvas, 0.55);
        decoded.done();
        if (blob && blob.size > 0 && blob.size <= MAX_COPY_FILE_BYTES) {
          const base = String(item.name || "page").replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_").slice(0, 40) || "page";
          return { blob: blob, name: "page_" + pageNo + "_" + base + ".jpg", mimeType: "image/jpeg" };
        }
      } catch (e) {
        try { decoded.done(); } catch (e2) {}
      }
    }
    // Could not compress: send the original only if the backend accepts it as-is.
    const t = String(item.type || "").toLowerCase();
    if (["image/jpeg", "image/jpg", "image/png", "image/webp"].indexOf(t) !== -1 && item.file.size <= MAX_COPY_FILE_BYTES) {
      return { blob: item.file, name: item.name, mimeType: t === "image/jpg" ? "image/jpeg" : t };
    }
    const err = new Error(/hei[cf]/i.test(t + " " + item.name)
      ? "HEIC photo is phone par nahi khuli"
      : "photo padhi nahi ja saki");
    err.permanent = true;
    throw err;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  async function postJson(payload, timeoutMs) {
    const ctrl = window.AbortController ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 60000) : null;
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined,
      });
      const text = await res.text();
      try { return JSON.parse(text); } catch (e) { throw new Error("server reply"); }
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /** Upload one photo with retries. Resolves true on success. */
  async function uploadOneCopy(item, pageNo, onTry) {
    const student = runnerState.student;
    let prepared;
    try {
      prepared = await prepareCopyItem(item, pageNo);
    } catch (e) {
      item.status = "failed";
      item.error = (e && e.message) || "photo taiyaar nahi hui";
      return false;
    }
    item.uploadSize = prepared.blob.size;
    const data = await blobToBase64(prepared.blob);
    let lastErr = "";
    for (let attempt = 1; attempt <= COPY_UPLOAD_TRIES; attempt++) {
      if (onTry) onTry(attempt);
      try {
        const res = await postJson({
          action: "upload_copy",
          passcode: student.passcode,
          studentName: student.name,
          phone: student.phone,
          testId: runnerState.test.id,
          testTitle: runnerState.test.title,
          files: [{ name: prepared.name, mimeType: prepared.mimeType, data: data }],
        }, COPY_UPLOAD_TIMEOUT_MS);
        if (res && res.ok) {
          item.status = "done";
          item.error = "";
          return true;
        }
        lastErr = (res && res.message) || "server ne upload nahi liya";
        // Permanent rejections: retrying will not help.
        if (/not unlocked|Invalid Passcode|khulega|already/i.test(lastErr)) break;
      } catch (e) {
        lastErr = (e && e.name === "AbortError") ? "time zyada lag gaya" : "internet problem";
      }
      if (attempt < COPY_UPLOAD_TRIES) await sleep(1500 * attempt);
    }
    item.status = "failed";
    item.error = lastErr;
    return false;
  }

  /** Upload every not-yet-uploaded photo, one request per photo. */
  async function uploadPendingCopies() {
    if (!runnerState) return { uploaded: 0, failed: 0, skipped: true };
    if (!APPS_SCRIPT_URL || runnerState.student.mode === "demo") {
      runnerState.files.forEach(function (f) { if (f.status !== "done") f.status = "done"; });
      setUploadNote("Demo mode: photos sirf preview ke liye hain, server par nahi jaati.", "info");
      return { uploaded: 0, failed: 0, demo: true };
    }
    if (runnerState.uploading) return { uploaded: 0, failed: 0, busy: true };
    runnerState.uploading = true;
    const files = runnerState.files;
    const todo = files.filter(function (f) { return f.status !== "done"; });
    let uploaded = 0;
    try {
      for (let i = 0; i < todo.length; i++) {
        const item = todo[i];
        const pageNo = files.indexOf(item) + 1;
        item.status = "uploading";
        refreshCopyHost();
        const ok = await uploadOneCopy(item, pageNo, function (attempt) {
          setUploadNote("Photo " + (i + 1) + " / " + todo.length + " upload ho rahi hai" + (attempt > 1 ? " (dobara koshish " + attempt + " / " + COPY_UPLOAD_TRIES + ")" : "") + "… Page band na karein.", "info");
        });
        if (ok) uploaded += 1;
        saveCopyFiles();
      }
    } finally {
      runnerState.uploading = false;
    }
    const failed = files.filter(function (f) { return f.status === "failed"; }).length;
    const done = files.filter(function (f) { return f.status === "done"; }).length;
    if (!files.length) {
      setUploadNote("Kripya pehle copy ki photo chuniye.", "err");
    } else if (failed) {
      const heic = files.some(function (f) { return f.status === "failed" && /HEIC/.test(f.error || ""); });
      setUploadNote(done + " photo upload hui, " + failed + " nahi hui. Internet check karke \"Dobara upload karein\" dabaiye." +
        (heic ? " HEIC photo ke liye phone ki Camera setting mein format \"Most Compatible\" (JPG) karke dobara photo lijiye." : "") +
        " Aapka test submit hua hai to result phir bhi save hai.", "err");
    } else {
      setUploadNote("Saari " + done + " photo upload ho gayi ✓ Sir ke paas pahunch gayi hain. Ab kuch aur bhejne ki zarurat nahi hai.", "info");
    }
    if (runnerState.submitted && !failed) idbDelete(progressKey(runnerState.student.passcode, runnerState.test.id));
    else saveCopyFiles();
    refreshCopyHost();
    return { uploaded: uploaded, failed: failed };
  }

  async function uploadHandwrittenCopy() {
    if (!runnerState || runnerState.uploading || runnerState.submitting) return;
    if (!runnerState.files.length) {
      setUploadNote("Kripya pehle copy ki photo chuniye.", "err");
      refreshCopyHost();
      return;
    }
    if (runnerState.files.every(function (f) { return f.status === "done"; })) {
      setUploadNote("Saari photos pehle hi upload ho chuki hain ✓", "info");
      return;
    }
    await uploadPendingCopies();
  }

  // ---------------------------------------------------------------------------
  // Resume after reload: answers + start time in localStorage, photos in IndexedDB
  // ---------------------------------------------------------------------------
  const PROGRESS_PREFIX = "tma_c10_progress_v1::";
  function progressKey(passcode, testId) {
    return PROGRESS_PREFIX + String(passcode || "").toUpperCase() + "::" + testId;
  }
  function saveProgress() {
    if (!runnerState || runnerState.submitted) return;
    try {
      localStorage.setItem(progressKey(runnerState.student.passcode, runnerState.test.id), JSON.stringify({
        answers: runnerState.answers,
        startedAt: runnerState.startedAt,
        currentIdx: runnerState.currentIdx,
        view: runnerState.view,
        student: runnerState.student,
        savedAt: Date.now(),
      }));
    } catch (e) {}
  }
  function loadProgress(passcode, testId) {
    try {
      const raw = localStorage.getItem(progressKey(passcode, testId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function clearProgress(passcode, testId) {
    try { localStorage.removeItem(progressKey(passcode, testId)); } catch (e) {}
  }

  function idbOpen() {
    return new Promise(function (resolve) {
      try {
        if (!window.indexedDB) { resolve(null); return; }
        const req = indexedDB.open("tma_c10_copies", 1);
        req.onupgradeneeded = function () { req.result.createObjectStore("files"); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }
  async function idbSet(key, value) {
    const db = await idbOpen();
    if (!db) return;
    try { await new Promise(function (res) { const tx = db.transaction("files", "readwrite"); tx.objectStore("files").put(value, key); tx.oncomplete = res; tx.onerror = res; }); } catch (e) {}
  }
  async function idbGet(key) {
    const db = await idbOpen();
    if (!db) return null;
    try { return await new Promise(function (res) { const rq = db.transaction("files", "readonly").objectStore("files").get(key); rq.onsuccess = function () { res(rq.result || null); }; rq.onerror = function () { res(null); }; }); } catch (e) { return null; }
  }
  async function idbDelete(key) {
    const db = await idbOpen();
    if (!db) return;
    try { db.transaction("files", "readwrite").objectStore("files").delete(key); } catch (e) {}
  }
  function saveCopyFiles() {
    if (!runnerState) return;
    const key = progressKey(runnerState.student.passcode, runnerState.test.id);
    const list = runnerState.files.map(function (f) {
      return { blob: f.file, name: f.name, size: f.size, type: f.type, kind: f.kind, status: f.status === "done" ? "done" : "pending" };
    });
    idbSet(key, list);
  }
  async function restoreCopyFiles(state) {
    const saved = await idbGet(progressKey(state.student.passcode, state.test.id));
    if (!saved || !saved.length || runnerState !== state) return;
    if (state.files.length) return; // student already chose new files
    state.files = saved.map(function (s) {
      let preview = "";
      if (s.kind === "image") { try { preview = URL.createObjectURL(s.blob); } catch (e) {} }
      return { file: s.blob, name: s.name, size: s.size, type: s.type, kind: s.kind, preview: preview, status: s.status === "done" ? "done" : "pending" };
    });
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
      '<p class="pts-write-note">Write answers neatly on notebook pages with your Name, Phone &amp; Passcode on Page 1, then upload clear photos / PDF of your handwritten copy below for CBSE step-marking. "Submit Test" dabane par chuni hui photos bhi apne aap upload ho jayengi.</p>' +
      subjectiveQuestionsOnly() +
      copyWidgetHtml() +
      '<div class="pts-qactions"><button type="button" class="btn btn-locked" data-part="A">← Back to Part A</button>' +
      '<button type="button" class="btn btn-gold" id="pts-submit-test"' + (runnerState.uploading ? " disabled" : "") + '>' + (runnerState.uploading ? "Photo upload ho rahi hai…" : "Submit Test") + '</button></div>' +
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
        saveProgress();
        renderRunnerQuestion();
      });
    });
    body.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        const qo = runnerState.qOrder && runnerState.qOrder.length === runnerState.questions.length ? runnerState.qOrder : null;
        runnerState.answers[qo ? qo[runnerState.currentIdx] : runnerState.currentIdx] = Number(b.getAttribute("data-pick"));
        saveProgress();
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

  function setSubmitButtons(disabled, label) {
    document.querySelectorAll("#pts-submit-test").forEach(function (b) {
      b.disabled = disabled;
      if (label) b.textContent = label;
    });
  }

  function submitPayload() {
    const student = runnerState.student;
    const test = runnerState.test;
    return {
      action: "submit",
      passcode: student.passcode,
      studentName: student.name,
      phone: student.phone,
      testId: test.id,
      testTitle: test.title,
      score: runnerState.partAScore,
      maxScore: runnerState.questions.length,
      timeTakenSec: runnerState.timeTakenSec,
      answersJson: JSON.stringify(runnerState.answers),
      tabSwitches: window.TMAAntiShare ? window.TMAAntiShare.tabSwitches() : 0,
    };
  }

  /** Save the score to the sheet, retrying network failures. Never throws. */
  async function syncScore(tries) {
    let lastMsg = "";
    for (let attempt = 1; attempt <= tries; attempt++) {
      try {
        const data = await postJson(submitPayload(), 45000);
        if (data && data.ok) {
          runnerState.syncFailed = false;
          return "Score & answers recorded in The Momentum Academy official sheet. This test is now locked for your passcode.";
        }
        if (data && data.alreadySubmitted) {
          runnerState.syncFailed = false;
          return data.message || "This test was already submitted with your passcode.";
        }
        runnerState.syncFailed = false; // server answered and refused: retrying will not change it
        return (data && data.message) || "Result server par save nahi ho paya. Kripya Sir ko is result ka screenshot dikhaiye.";
      } catch (e) {
        lastMsg = "network";
      }
      if (attempt < tries) await sleep(2000 * attempt);
    }
    runnerState.syncFailed = true;
    return "Internet ki wajah se result abhi sheet mein save nahi ho paya. Neeche \"Result dobara save karein\" dabaiye (ya internet theek hone par page dobara kholiye, result apne aap save ho jayega).";
  }

  const PENDING_SYNC_KEY = "tma_c10_pending_sync_v1";
  function storePendingSync(payload) {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "[]");
      const rest = all.filter(function (p) { return !(p.passcode === payload.passcode && p.testId === payload.testId); });
      rest.push(payload);
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(rest));
    } catch (e) {}
  }
  function dropPendingSync(passcode, testId) {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "[]");
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(all.filter(function (p) { return !(p.passcode === passcode && p.testId === testId); })));
    } catch (e) {}
  }
  async function flushPendingSync() {
    let all = [];
    try { all = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "[]"); } catch (e) { all = []; }
    for (const p of all) {
      try {
        const data = await postJson(p, 45000);
        // ok, or already submitted (the earlier try actually reached the sheet): done either way.
        if (data && (data.ok || data.alreadySubmitted)) dropPendingSync(p.passcode, p.testId);
        else if (data && data.message && !/busy|Server error/i.test(data.message)) dropPendingSync(p.passcode, p.testId);
      } catch (e) { /* still offline */ }
    }
  }

  async function retryScoreSync() {
    if (!runnerState || !runnerState.syncFailed) return;
    runnerState.lastSyncNote = "Result dobara save ho raha hai…";
    renderResultScreen(runnerState.lastAuto, runnerState.lastSyncNote);
    const note = await syncScore(3);
    if (!runnerState.syncFailed) dropPendingSync(runnerState.student.passcode, runnerState.test.id);
    runnerState.lastSyncNote = note;
    renderResultScreen(runnerState.lastAuto, note);
  }

  async function submitActiveTest(isAuto) {
    if (!runnerState || runnerState.submitted || runnerState.submitting) return;
    if (runnerState.uploading && !isAuto) {
      setUploadNote("Photo upload ho rahi hai. Upload poora hone ke baad Submit Test dabaiye.", "info");
      return;
    }
    const pendingPhotos = runnerState.files.filter(function (f) { return f.status !== "done"; }).length;
    if (!isAuto) {
      let msg = "Kya aap test submit karna chahte hain? Submit ke baad answers badal nahi sakte.";
      if (pendingPhotos) msg += "\n\nAapki " + pendingPhotos + " copy photo submit ke saath apne aap upload ho jayegi.";
      else if (!runnerState.files.length) msg += "\n\nDhyan dein: abhi Part B copy ki koi photo nahi chuni gayi hai. Submit ke baad bhi result page par photo upload kar sakte hain.";
      if (!window.confirm(msg)) return;
    }
    // If a photo upload is still running (timer ended), wait for it, max 2 minutes.
    if (runnerState.uploading) {
      const t0 = Date.now();
      while (runnerState.uploading && Date.now() - t0 < 120000) await sleep(500);
    }
    if (!runnerState || runnerState.submitted) return;
    runnerState.submitting = true;
    setSubmitButtons(true, "Submit ho raha hai…");
    if (runnerState.timerId) clearInterval(runnerState.timerId);

    const test = runnerState.test;
    const student = runnerState.student;
    const questions = runnerState.questions;
    const answers = runnerState.answers;

    let correct = 0;
    questions.forEach(function (q, idx) {
      if (answers[idx] === q.ans) correct += 1;
    });
    runnerState.partAScore = correct; // Part A: 1 mark each
    runnerState.lastAuto = isAuto;
    runnerState.timeTakenSec = Math.max(1, Math.min(runnerState.totalSec, Math.round((Date.now() - runnerState.startedAt) / 1000)));

    saveLocalAttempt(student.passcode, test.id, {
      timestamp: new Date().toISOString(),
      score: correct,
      maxScore: questions.length,
      timeTakenSec: runnerState.timeTakenSec,
    });

    // 1) Save the result FIRST, so a photo problem can never lose the submission.
    let syncNote = student.mode === "demo"
      ? "Demo submission recorded locally (1-attempt lock active for this passcode)."
      : "Submitting score to The Momentum Academy sheet…";
    if (APPS_SCRIPT_URL && student.mode === "live") {
      syncNote = await syncScore(3);
      if (runnerState.syncFailed) storePendingSync(submitPayload());
    }

    runnerState.submitted = true;
    runnerState.submitting = false;
    if (window.TMAAntiShare) window.TMAAntiShare.submitted();
    clearProgress(student.passcode, test.id);
    runnerState.lastSyncNote = syncNote;

    // 2) Then upload any chosen photos that are not uploaded yet (one by one, with retries).
    const stillPending = runnerState.files.filter(function (f) { return f.status !== "done"; }).length;
    if (stillPending) {
      runnerState.uploadNote = "Result save ho gaya. Ab copy ki photos upload ho rahi hain…";
      runnerState.uploadNoteType = "info";
    } else if (!runnerState.files.length) {
      runnerState.uploadNote = "Part B copy ki photo abhi upload nahi hui hai. Neeche se copy ki photos chunkar \"Copy Upload Karein\" dabaiye.";
      runnerState.uploadNoteType = "info";
    }
    renderResultScreen(isAuto, syncNote);
    if (stillPending) {
      // keep a copy of the photos until they are uploaded, in case the page closes
      await uploadPendingCopies();
    }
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
        '</div>' +
        (runnerState.syncFailed ? '<div style="margin-top:.6rem"><button type="button" class="btn btn-gold" id="pts-retry-sync">Result dobara save karein</button></div>' : '') +
        '</div>' +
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
      const retryBtn = document.getElementById("pts-retry-sync");
      if (retryBtn) retryBtn.addEventListener("click", retryScoreSync);
    }
  }

  window.addEventListener("beforeunload", function (e) {
    if (!runnerState) return;
    const pendingPhotos = runnerState.submitted && runnerState.files.some(function (f) { return f.status !== "done"; });
    if (runnerState.uploading || runnerState.submitting || pendingPhotos || runnerState.syncFailed) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  window.addEventListener("pagehide", saveProgress);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") saveProgress(); });
  window.addEventListener("online", function () { flushPendingSync(); });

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
    flushPendingSync();
  });
})();