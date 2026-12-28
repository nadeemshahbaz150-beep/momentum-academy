/* The Momentum Academy — Class 10th CBSE Board Paid Test Series (2 Jan – 10 Feb 2027) */
(function () {
  "use strict";

  // =========================================================================
  // 1. BACKEND & TEST STATUS CONFIGURATION (Edit here to flip tests LIVE)
  // =========================================================================
  // Paste your deployed Google Apps Script Web App URL below when ready.
  // While empty, demo passcodes (TMA-DEMO, TMA-2027) work locally so Sir can test immediately.
  const APPS_SCRIPT_URL = "";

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
    { id: "T1",  num: 1,  phase: "phase1", date: "2 Jan 2027",  day: "Sat", subject: "Maths",   title: "Maths Part 1",   syllabus: "Ch 1–5 (Real Numbers, Polynomials, Linear Eq., Quadratic Eq., AP)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LIVE" },
    { id: "T2",  num: 2,  phase: "phase1", date: "4 Jan 2027",  day: "Mon", subject: "Science", title: "Science Part 1", syllabus: "Chemistry Ch 1–4 (Chemical Reactions, Acids-Bases, Metals, Carbon)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T3",  num: 3,  phase: "phase1", date: "6 Jan 2027",  day: "Wed", subject: "SST",     title: "SST Part 1",     syllabus: "Full History + Map Work", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T4",  num: 4,  phase: "phase1", date: "8 Jan 2027",  day: "Fri", subject: "Maths",   title: "Maths Part 2",   syllabus: "Ch 6–10 (Triangles, Coordinate Geometry, Trigonometry, Circles)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T5",  num: 5,  phase: "phase1", date: "10 Jan 2027", day: "Sun", subject: "Science", title: "Science Part 2", syllabus: "Biology Ch 5–8, 13 (Life Processes, Control, Reproduction, Heredity, Environment)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T6",  num: 6,  phase: "phase1", date: "12 Jan 2027", day: "Tue", subject: "SST",     title: "SST Part 2",     syllabus: "Geography + Economics", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED", holidayAfter: "14 Jan 2027 (Thu) — Makar Sankranti Holiday" },
    { id: "T7",  num: 7,  phase: "phase1", date: "15 Jan 2027", day: "Fri", subject: "Maths",   title: "Maths Part 3",   syllabus: "Ch 11–14 (Areas Related to Circles, Surface Areas & Volumes, Statistics, Probability)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T8",  num: 8,  phase: "phase1", date: "17 Jan 2027", day: "Sun", subject: "Science", title: "Science Part 3", syllabus: "Physics Ch 9–12 (Light, Human Eye, Electricity, Magnetic Effects)", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },
    { id: "T9",  num: 9,  phase: "phase1", date: "19 Jan 2027", day: "Tue", subject: "SST",     title: "SST Part 3",     syllabus: "Full Civics + Full Map Work", marks: 40, durationMin: 90,  durationLabel: "1.5 Hours", status: "LOCKED" },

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

  // Sample CBSE Class 10 Maths (Ch 1–5) Questions for Test 1 (10 Qs × 4 Marks = 40 Marks)
  const TEST_QUESTIONS = {
    T1: [
      {
        q: "If HCF(65, 117) is expressible in the form 65m − 117, then the value of m is:",
        opts: ["1", "2", "3", "4"],
        ans: 1,
        exp: "HCF(65, 117) = 13. So 65m − 117 = 13 ⇒ 65m = 130 ⇒ m = 2.",
      },
      {
        q: "The largest number which divides 70 and 125, leaving remainders 5 and 8 respectively, is:",
        opts: ["13", "65", "875", "1750"],
        ans: 0,
        exp: "Required number = HCF(70 − 5, 125 − 8) = HCF(65, 117) = 13.",
      },
      {
        q: "If α and β are the zeroes of the quadratic polynomial p(x) = x² − 5x + 6, then the value of α + β − αβ is:",
        opts: ["1", "−1", "11", "−11"],
        ans: 1,
        exp: "α + β = 5 and αβ = 6. Therefore α + β − αβ = 5 − 6 = −1.",
      },
      {
        q: "A quadratic polynomial whose zeroes are −3 and 4 is:",
        opts: ["x² − x − 12", "x² + x + 12", "x² − x + 12", "2x² + 2x − 24"],
        ans: 0,
        exp: "Sum of zeroes = 1, Product = −12 ⇒ p(x) = x² − (1)x + (−12) = x² − x − 12.",
      },
      {
        q: "For what value of k will the pair of linear equations 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have no solution?",
        opts: ["k = 1", "k = 2", "k = −2", "k = 0"],
        ans: 1,
        exp: "For no solution: 3/(2k − 1) = 1/(k − 1) ≠ 1/(2k + 1) ⇒ 3k − 3 = 2k − 1 ⇒ k = 2.",
      },
      {
        q: "The pair of equations x + 2y = 5 and −3x − 6y + 15 = 0 has:",
        opts: ["A unique solution", "Exactly two solutions", "Infinitely many solutions", "No solution"],
        ans: 2,
        exp: "Here a₁/a₂ = 1/(−3), b₁/b₂ = 2/(−6) = −1/3, c₁/c₂ = (−5)/15 = −1/3. All ratios are equal ⇒ infinitely many solutions.",
      },
      {
        q: "The nature of roots of the quadratic equation 2x² − 4x + 3 = 0 is:",
        opts: ["Two distinct real roots", "Two equal real roots", "No real roots", "More than two real roots"],
        ans: 2,
        exp: "Discriminant D = b² − 4ac = (−4)² − 4(2)(3) = 16 − 24 = −8 < 0 ⇒ No real roots.",
      },
      {
        q: "If one root of the quadratic equation 2x² + kx − 6 = 0 is 2, then the value of k is:",
        opts: ["1", "−1", "2", "−2"],
        ans: 1,
        exp: "Substitute x = 2: 2(4) + 2k − 6 = 0 ⇒ 2 + 2k = 0 ⇒ k = −1.",
      },
      {
        q: "The 11th term of the AP: −3, −1/2, 2, … is:",
        opts: ["28", "22", "−38", "−48.5"],
        ans: 1,
        exp: "a = −3, d = (−1/2) − (−3) = 5/2. a₁₁ = a + 10d = −3 + 10(5/2) = −3 + 25 = 22.",
      },
      {
        q: "The sum of the first 20 odd natural numbers is:",
        opts: ["200", "380", "400", "420"],
        ans: 2,
        exp: "Sum of first n odd natural numbers = n². For n = 20, sum = 20² = 400.",
      },
    ],
  };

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
        if (isLive) {
          html += '<button type="button" class="btn btn-navy" data-attempt-test="' + t.id + '">Attempt Test →</button>';
        } else {
          html += '<button type="button" class="btn btn-locked" data-register-test="' + t.id + '">🔒 Register ₹100</button>';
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
    container.querySelectorAll("[data-register-test]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tid = btn.getAttribute("data-register-test");
        const sel = document.getElementById("reg-test-select");
        if (sel) {
          sel.value = tid;
          updateWhatsAppLink();
        }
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
    const sel = document.getElementById("reg-test-select");
    if (!sel) return;
    let opts = '<option value="ALL_21">Full 21-Test Series (All 3 Phases — Maths, Science &amp; SST)</option>';
    TEST_CONFIG.forEach(function (t) {
      const numStr = String(t.num).padStart(2, "0");
      opts += '<option value="' + t.id + '">Test ' + numStr + ': ' + escapeHtml(t.date) + ' — ' + escapeHtml(t.title) + ' (₹100)</option>';
    });
    sel.innerHTML = opts;
  }

  function updateWhatsAppLink() {
    const nameEl = document.getElementById("reg-name");
    const classEl = document.getElementById("reg-class");
    const schoolEl = document.getElementById("reg-school");
    const testEl = document.getElementById("reg-test-select");
    const previewEl = document.getElementById("reg-wa-preview");
    const linkEl = document.getElementById("reg-wa-btn");
    if (!linkEl) return;

    const name = (nameEl && nameEl.value.trim()) || "[Student Name]";
    const cls = (classEl && classEl.value.trim()) || "Class 10 (CBSE)";
    const school = (schoolEl && schoolEl.value.trim()) || "[School Name]";
    const selectedLabel = testEl && testEl.selectedOptions[0]
      ? testEl.selectedOptions[0].textContent
      : "Full 21-Test Series";

    const msg = [
      "Hello Sir, I want to register for The Momentum Academy Class 10th CBSE Board Paid Test Series (Jan–Feb 2027).",
      "",
      "Student Name: " + name,
      "Class: " + cls,
      "School: " + school,
      "Selected Test/Series: " + selectedLabel,
      "",
      "I am attaching my UPI payment screenshot below. Please share my unique Student Passcode (TMA-XXXX)."
    ].join("\n");

    if (previewEl) previewEl.textContent = msg;
    linkEl.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function initRegistrationForm() {
    populateTestDropdown();
    ["reg-name", "reg-class", "reg-school", "reg-test-select"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateWhatsAppLink);
      if (el) el.addEventListener("change", updateWhatsAppLink);
    });
    updateWhatsAppLink();
  }

  // =========================================================================
  // 5. PASSCODE GATE MODAL & BACKEND VERIFICATION
  // =========================================================================
  function openPasscodeModal(testId) {
    const test = TEST_CONFIG.find(function (t) { return t.id === testId; });
    if (!test) return;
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
        message: "Passcode " + cleanCode + " has already submitted " + test.title + ". Each student gets 1 attempt per test.",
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
    const questions = TEST_QUESTIONS[test.id] || TEST_QUESTIONS.T1;
    const totalSec = test.durationMin * 60;

    runnerState = {
      test: test,
      student: student,
      questions: questions,
      answers: new Array(questions.length).fill(null),
      currentIdx: 0,
      totalSec: totalSec,
      remainingSec: totalSec,
      startedAt: Date.now(),
      submitted: false,
      timerId: null,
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

  function renderRunnerQuestion() {
    if (!runnerState) return;
    const body = document.getElementById("pts-runner-content");
    if (!body) return;

    const questions = runnerState.questions;
    const answers = runnerState.answers;
    const currentIdx = runnerState.currentIdx;
    const q = questions[currentIdx];
    const answeredCount = answers.filter(function (a) { return a !== null; }).length;
    const keys = ["A", "B", "C", "D"];

    let navHtml = '<div class="pts-qnav" aria-label="Question navigator">';
    questions.forEach(function (_, idx) {
      const cls = idx === currentIdx ? "current" : answers[idx] !== null ? "answered" : "";
      navHtml += '<button type="button" class="pts-qpill ' + cls + '" data-goto="' + idx + '">' + (idx + 1) + '</button>';
    });
    navHtml += '</div>';

    let optsHtml = '<div class="pts-qopts">';
    q.opts.forEach(function (optText, i) {
      const sel = answers[currentIdx] === i ? "selected" : "";
      optsHtml += '<button type="button" class="pts-opt ' + sel + '" data-pick="' + i + '">' +
        '<span class="pts-opt-key">' + keys[i] + '</span>' +
        '<span>' + escapeHtml(optText) + '</span></button>';
    });
    optsHtml += '</div>';

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:.8rem;font-size:.9rem;color:var(--muted)">' +
      '<span>Question <strong>' + (currentIdx + 1) + '</strong> of ' + questions.length + '</span>' +
      '<span>Answered: <strong>' + answeredCount + '/' + questions.length + '</strong> • 4 Marks each</span></div>' +
      navHtml +
      '<div class="pts-qcard"><h3 style="margin:0;font-size:1.12rem;color:var(--navy-dark)">Q' + (currentIdx + 1) + '. ' + escapeHtml(q.q) + '</h3>' + optsHtml + '</div>' +
      '<div class="pts-qactions">' +
      '<button type="button" class="btn btn-locked" id="pts-prev-q" ' + (currentIdx === 0 ? "disabled" : "") + '>← Previous</button>' +
      '<div style="display:flex;gap:.6rem;flex-wrap:wrap">' +
      (currentIdx < questions.length - 1 ? '<button type="button" class="btn btn-navy" id="pts-next-q">Next Question →</button>' : "") +
      '<button type="button" class="btn btn-gold" id="pts-submit-test">Submit Test</button></div></div>';

    body.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        runnerState.currentIdx = Number(b.getAttribute("data-goto"));
        renderRunnerQuestion();
      });
    });
    body.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        runnerState.answers[runnerState.currentIdx] = Number(b.getAttribute("data-pick"));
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
    if (runnerState.timerId) clearInterval(runnerState.timerId);

    const test = runnerState.test;
    const student = runnerState.student;
    const questions = runnerState.questions;
    const answers = runnerState.answers;
    const startedAt = runnerState.startedAt;

    const marksPerQ = Math.round(test.marks / questions.length);
    let correct = 0;
    questions.forEach(function (q, idx) {
      if (answers[idx] === q.ans) correct += 1;
    });
    const score = correct * marksPerQ;
    const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const pct = Math.round((score / test.marks) * 100);

    saveLocalAttempt(student.passcode, test.id, {
      timestamp: new Date().toISOString(),
      score: score,
      maxScore: test.marks,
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
            maxScore: test.marks,
            timeTakenSec: timeTakenSec,
            answersJson: JSON.stringify(answers),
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

    const waShareText = "Hello Sir, I completed " + test.title + " (" + student.passcode + "). Name: " + student.name + ", Score: " + score + "/" + test.marks + " (" + pct + "%).";
    const body = document.getElementById("pts-runner-content");
    if (body) {
      body.innerHTML =
        '<div class="pts-result-card">' +
        '<span class="pts-status live">' + (isAuto ? "Time Up — Auto-Submitted" : "Test Submitted") + '</span>' +
        '<h2 style="margin-top:.7rem">' + escapeHtml(test.title) + ' — Result</h2>' +
        '<div class="pts-score-big">' + score + ' / ' + test.marks + '</div>' +
        '<p style="font-size:1rem;color:var(--navy);font-weight:600;margin-bottom:.4rem">' + pct + '% • ' + correct + ' of ' + questions.length + ' Correct • Time Taken: ' + formatTime(timeTakenSec) + '</p>' +
        '<p class="pts-alert info" style="max-width:600px;margin:.9rem auto">' + escapeHtml(syncNote) + '</p>' +
        '<div style="display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap;margin-top:1.1rem">' +
        '<button type="button" class="btn btn-navy" id="pts-close-runner">Back to 21-Test Dashboard</button>' +
        '<a class="btn btn-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waShareText) + '" target="_blank" rel="noopener">Share Score on WhatsApp</a>' +
        '</div></div><h3 style="margin-bottom:.9rem">Question-wise Answer Review</h3>' + reviewHtml;

      const closeBtn = document.getElementById("pts-close-runner");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          const wrap = document.getElementById("pts-runner-wrap");
          if (wrap) wrap.classList.add("hidden");
          document.body.style.overflow = "";
          runnerState = null;
        });
      }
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