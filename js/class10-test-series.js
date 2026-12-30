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
        q: "The HCF of 96 and 404 is:",
        opts: ["4", "8", "12", "16"],
        ans: 0,
        exp: "By the Fundamental Theorem of Arithmetic, 96 = 2^5 × 3 and 404 = 2^2 × 101, so HCF = 2^2 = 4.",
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
        q: "Assertion (A): The decimal expansion of 23/(2^3 × 5^2) terminates.\nReason (R): A rational number p/q in lowest terms has a terminating decimal expansion if the prime factorisation of q is of the form 2^m × 5^n.",
        opts: [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true",
        ],
        ans: 0,
        exp: "The denominator is of the form 2^m × 5^n, so the decimal terminates. R is true and correctly explains A.",
        kind: "ar",
      },
      {
        q: "Assertion (A): The 10th term of the AP 5, 8, 11, … is 32.\nReason (R): The nth term of an AP is aₙ = a + (n − 1)d.",
        opts: [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true",
        ],
        ans: 0,
        exp: "a = 5, d = 3, a₁₀ = 5 + 9×3 = 32. R is the correct formula and explains A.",
        kind: "ar",
      },
    ],
  };


  // Part B — Subjective written questions for Test 1 (Maths Part 1, Ch 1–5). 30 Marks.
  const SUBJECTIVE_QUESTIONS = {
    T1: [
      {
        section: "B",
        sectionTitle: "Section B — Very Short Answer",
        marks: 2,
        q: "Find the HCF and LCM of 12 and 18 using the Fundamental Theorem of Arithmetic, and verify that HCF × LCM = 12 × 18.",
        orQ: "Show that 3 + 2√5 is irrational, given that √5 is irrational.",
      },
      {
        section: "B",
        sectionTitle: "Section B — Very Short Answer",
        marks: 2,
        q: "If one zero of the quadratic polynomial x² − 3x + k is 2, find the value of k.",
      },
      {
        section: "B",
        sectionTitle: "Section B — Very Short Answer",
        marks: 2,
        q: "Find the 10th term of the AP: 2, 7, 12, …",
      },
      {
        section: "C",
        sectionTitle: "Section C — Short Answer",
        marks: 3,
        q: "Prove that √3 is irrational.",
        orQ: "Find the zeroes of the quadratic polynomial x² + 7x + 10, and verify the relationship between the zeroes and its coefficients.",
      },
      {
        section: "C",
        sectionTitle: "Section C — Short Answer",
        marks: 3,
        q: "Solve the pair of linear equations 2x + 3y = 11 and 2x − 4y = −24 by the substitution method, and hence find the value of m for which y = mx + 3.",
      },
      {
        section: "D",
        sectionTitle: "Section D — Long Answer",
        marks: 5,
        q: "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.",
        orQ: "Solve the quadratic equation 2x² − 7x + 3 = 0 by the quadratic formula, and state the nature of its roots using the discriminant.",
      },
      {
        section: "D",
        sectionTitle: "Section D — Long Answer",
        marks: 5,
        q: "The sum of the 4th and 8th terms of an AP is 24, and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP.",
      },
      {
        section: "E",
        sectionTitle: "Section E — Case-Based Study",
        marks: 4,
        caseText: "Case Study 1: A school library has two shelves. Shelf A has books arranged so that the number of books in the nth position follows an AP. The first term is 6 and the common difference is 4. Shelf B follows the AP 3, 8, 13, …",
        parts: [
          { label: "(i)", marks: 1, q: "Write the first three terms of the AP on Shelf A." },
          { label: "(ii)", marks: 1, q: "Find the common difference of the AP on Shelf B." },
          { label: "(iii)", marks: 2, q: "Find the 15th term of the AP on Shelf A.", orQ: "Find the sum of the first 10 terms of the AP on Shelf B." },
        ],
      },
      {
        section: "E",
        sectionTitle: "Section E — Case-Based Study",
        marks: 4,
        caseText: "Case Study 2: In a class test, the marks of two students satisfy the pair of linear equations x + y = 14 and x − y = 4, where x and y are the marks of the two students.",
        parts: [
          { label: "(i)", marks: 1, q: "Write the given pair of equations in the form a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0." },
          { label: "(ii)", marks: 1, q: "Check whether this pair of linear equations is consistent." },
          { label: "(iii)", marks: 2, q: "Solve the pair by the elimination method and find the marks of both students.", orQ: "Solve the pair by the substitution method and find the marks of both students." },
        ],
      },
    ],
  };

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
        if (isLive) {
          html += '<button type="button" class="btn btn-navy" data-attempt-test="' + t.id + '">Attempt Test →</button>';
        } else {
          html += '<button type="button" class="btn btn-locked" data-register-test="' + t.id + '">🔒 Unlock All 21 Tests — ₹100</button>';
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
    return '<p class="pts-syllabus-badge">Strictly CBSE 2026–27 Rationalised Syllabus • Official Section A–E Pattern (50% Competency Focus)</p>' +
      '<div class="pts-part-tabs" role="tablist" aria-label="Test parts">' +
      '<button type="button" class="pts-part-tab' + (view === "A" ? " active" : "") + '" data-part="A">Part A — Objective (10 Marks)</button>' +
      '<button type="button" class="pts-part-tab' + (view === "B" ? " active" : "") + '" data-part="B">Part B — Subjective (30 Marks)</button>' +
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
      ? (currentPartAScore() + " / 10")
      : (currentPartAScore() + " / 10 (Part A not submitted yet)");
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

  function subjectiveQuestionsOnly() {
    const test = runnerState.test;
    const items = SUBJECTIVE_QUESTIONS[test.id] || SUBJECTIVE_QUESTIONS.T1;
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
      if (item.q) html += '<p>' + escapeHtml(item.q) + '</p>';
      if (item.orQ) html += '<p class="pts-or">OR</p><p>' + escapeHtml(item.orQ) + '</p>';
      if (item.parts) {
        item.parts.forEach(function (part) {
          html += '<p><strong>' + escapeHtml(part.label) + '</strong> ' + escapeHtml(part.q) + ' <em>(' + part.marks + ' Mark' + (part.marks === 1 ? "" : "s") + ')</em></p>';
          if (part.orQ) html += '<p class="pts-or">OR</p><p>' + escapeHtml(part.orQ) + ' <em>(' + part.marks + ' Marks)</em></p>';
        });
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
      '<div class="pts-part-head"><h2>Part B — Subjective (Written Questions — 30 Marks)</h2>' +
      '<p>Handwritten copy submission • Total Test = 40 Marks (Part A 10 + Part B 30)</p></div>' +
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
      partSwitcherHtml() +
      '<div class="pts-part-head"><h2>Part A — Section A (Online, 10 Marks)</h2><p>8 MCQs × 1 Mark + 2 Assertion–Reason MCQs × 1 Mark = 10 Marks • Instant auto-scoring</p></div>' +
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
      maxScore: 10,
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
            maxScore: 10,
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
        '<div class="pts-score-big">' + score + ' / 10</div>' +
        '<p style="font-size:1rem;color:var(--navy);font-weight:600;margin-bottom:.4rem">Part A Objective Score • ' + pct + '% • ' + correct + ' of ' + questions.length + ' Correct • Time Taken: ' + formatTime(timeTakenSec) + '</p>' +
        '<p style="margin:.4rem 0 0;color:var(--muted)">Part B Subjective (30 Marks) is checked from your handwritten copy with CBSE step-marking. Total Test = 40 Marks.</p>' +
        '<p class="pts-alert info" style="max-width:600px;margin:.9rem auto">' + escapeHtml(syncNote || "") + '</p>' +
        '<div style="display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap;margin-top:1.1rem">' +
        '<button type="button" class="btn btn-navy" id="pts-close-runner">Back to 21-Test Dashboard</button>' +
        '<a class="btn btn-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waShareText) + '" target="_blank" rel="noopener">Share Score on WhatsApp</a>' +
        '</div></div>' +
        '<div class="pts-subjective">' +
        '<h2 style="margin-top:1.2rem">Part B — Subjective Questions (30 Marks)</h2>' +
        '<p class="pts-write-note">Write answers neatly on notebook pages with your Name, Phone &amp; Passcode on Page 1, then upload clear photos / PDF of your handwritten copy below for CBSE step-marking.</p>' +
        subjectiveQuestionsOnly() +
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