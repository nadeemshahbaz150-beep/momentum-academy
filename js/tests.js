/* Test series: list, quiz, instant result, review, performance saved on device */
(function () {
  "use strict";
  var T = window.TMA, TESTS = window.TMA_TESTS || [];
  var listView = document.getElementById("tests-list-view");
  var quizView = document.getElementById("quiz-view");
  var resultView = document.getElementById("result-view");
  if (!listView) return;
  var LETTERS = ["A", "B", "C", "D"];

  function attemptsKey() {
    var s = T.readJSON("tma_session_v1", null);
    return s && s.mobile ? "tma_attempts_v1_" + s.mobile : "tma_attempts_v1_guest";
  }
  function getAttempts() { return T.readJSON(attemptsKey(), []); }
  function saveAttempt(a) { var arr = getAttempts(); arr.push(a); if (arr.length > 200) arr = arr.slice(-200); T.writeJSON(attemptsKey(), arr); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return iso; } }
  function bestOf(id, arr) { var b = null; arr.forEach(function (a) { if (a.testId === id && (b === null || a.percent > b)) b = a.percent; }); return b; }

  function renderList() {
    var arr = getAttempts();
    var logged = !!T.readJSON("tma_session_v1", null);
    document.getElementById("tests-list").innerHTML = TESTS.map(function (t) {
      var best = bestOf(t.id, arr);
      return '<article class="card test-card"><div class="t-meta"><span class="tag">' + T.esc(t.cls) + '</span><span class="tag navy">' + T.esc(t.subject) + '</span><span class="tag navy">' + t.questions.length + ' sawaal</span></div>' +
        '<h3>' + T.esc(t.title) + '</h3><p>' + T.esc(t.desc) + '</p>' +
        (best !== null ? '<p><strong>Aapka best score:</strong> ' + best + '%</p>' : '') +
        '<button class="btn btn-gold" type="button" data-start="' + t.id + '">Test shuru karein</button></article>';
    }).join("");
    renderPerformance(arr, logged);
  }

  function renderPerformance(arr, logged) {
    var box = document.getElementById("tests-performance");
    var note = logged ? "" : '<p class="hint">Aap guest ke roop mein test de rahe hain. Results isi device par save honge. <a href="login.html?next=tests.html">Login</a> karne par results aapke apne account (isi device par) mein save honge.</p>';
    if (!arr.length) { box.innerHTML = note + '<p class="muted">Abhi tak koi test nahi diya gaya hai. Pehla test dein aur apni progress yahan dekhein.</p>'; return; }
    var total = arr.length;
    var avg = Math.round(arr.reduce(function (s, a) { return s + a.percent; }, 0) / total);
    var best = Math.max.apply(null, arr.map(function (a) { return a.percent; }));
    var bars = TESTS.map(function (t) {
      var b = bestOf(t.id, arr);
      return '<div class="bar-row"><span>' + T.esc(t.title.split("–")[0].trim()) + '</span><div class="bar"><span style="width:' + (b || 0) + '%"></span></div><span>' + (b === null ? "–" : b + "%") + '</span></div>';
    }).join("");
    var rows = arr.slice().reverse().slice(0, 10).map(function (a) {
      return '<tr><td>' + T.esc(a.title) + '</td><td>' + a.score + ' / ' + a.total + '</td><td>' + a.percent + '%</td><td>' + fmtDate(a.date) + '</td></tr>';
    }).join("");
    box.innerHTML = note + '<div class="grid grid-3" style="margin-bottom:1.2rem"><div class="stat"><strong>' + total + '</strong><span>Tests diye</span></div><div class="stat"><strong>' + avg + '%</strong><span>Average score</span></div><div class="stat"><strong>' + best + '%</strong><span>Best score</span></div></div>' +
      '<h3>Har test mein best score</h3>' + bars +
      '<h3 class="mt-2">Haal ke results</h3><div class="table-wrap"><table class="result-table"><thead><tr><th>Test</th><th>Score</th><th>Pratishat</th><th>Samay</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  // ---------- Quiz ----------
  var cur = null, answers = [], idx = 0;
  function startTest(id) {
    cur = TESTS.filter(function (t) { return t.id === id; })[0];
    if (!cur) return;
    answers = cur.questions.map(function () { return null; });
    idx = 0;
    listView.classList.add("hidden"); resultView.classList.add("hidden"); quizView.classList.remove("hidden");
    renderQuestion();
    window.scrollTo({ top: quizView.offsetTop - 90, behavior: "smooth" });
  }
  function renderQuestion() {
    var q = cur.questions[idx], n = cur.questions.length;
    var answered = answers.filter(function (a) { return a !== null; }).length;
    quizView.innerHTML = '<div class="quiz-top"><h2 style="margin:0;font-size:1.3rem">' + T.esc(cur.title) + '</h2><span class="tag navy">Sawaal ' + (idx + 1) + ' / ' + n + '</span></div>' +
      '<div class="progress-bar" aria-hidden="true"><span style="width:' + Math.round(((idx + 1) / n) * 100) + '%"></span></div>' +
      '<div class="q-card"><p class="q-text">' + (idx + 1) + '. ' + T.esc(q.q) + '</p><div class="options" role="radiogroup" aria-label="Vikalp">' +
      q.o.map(function (op, i) {
        var sel = answers[idx] === i;
        return '<label class="option' + (sel ? ' selected' : '') + '"><input type="radio" name="opt" value="' + i + '"' + (sel ? ' checked' : '') + '><span class="ol">' + LETTERS[i] + '</span><span>' + T.esc(op) + '</span></label>';
      }).join("") + '</div>' +
      '<div class="quiz-nav"><button class="btn btn-ghost" type="button" data-prev' + (idx === 0 ? ' disabled' : '') + '>← Pichhla</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-clear>Uttar hatayein</button>' +
      (idx < n - 1 ? '<button class="btn btn-navy" type="button" data-next>Agla →</button>' : '<button class="btn btn-gold" type="button" data-submit>Test Submit karein</button>') +
      '</div>' +
      (idx < n - 1 ? '<div class="text-center mt-2"><button class="btn btn-gold btn-sm" type="button" data-submit>Test Submit karein</button></div>' : '') +
      '</div>' +
      '<div class="q-dots" aria-label="Sawaal suchi">' + cur.questions.map(function (_, i) { return '<button type="button" data-goto="' + i + '" class="' + (answers[i] !== null ? 'answered ' : '') + (i === idx ? 'current' : '') + '" aria-label="Sawaal ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join("") + '</div>' +
      '<p class="hint mt-1">Uttar diye: ' + answered + ' / ' + n + '</p>';
  }
  quizView.addEventListener("change", function (e) {
    if (e.target.name === "opt") { answers[idx] = parseInt(e.target.value, 10); renderQuestion(); }
  });
  quizView.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-prev") && idx > 0) { idx--; renderQuestion(); }
    else if (b.hasAttribute("data-next") && idx < cur.questions.length - 1) { idx++; renderQuestion(); }
    else if (b.hasAttribute("data-goto")) { idx = parseInt(b.getAttribute("data-goto"), 10); renderQuestion(); }
    else if (b.hasAttribute("data-clear")) { answers[idx] = null; renderQuestion(); }
    else if (b.hasAttribute("data-submit")) submitTest();
  });
  function submitTest() {
    var un = answers.filter(function (a) { return a === null; }).length;
    if (un > 0 && !confirm(un + " sawaal ka uttar nahi diya gaya hai. Kya aap test submit karna chahte hain?")) return;
    var score = 0, correct = 0, wrong = 0, skipped = 0;
    cur.questions.forEach(function (q, i) {
      if (answers[i] === null) skipped++;
      else if (answers[i] === q.a) { score++; correct++; }
      else wrong++;
    });
    var total = cur.questions.length, percent = Math.round((score / total) * 100);
    saveAttempt({ testId: cur.id, title: cur.title, score: score, total: total, percent: percent, date: new Date().toISOString() });
    showResult(score, total, percent, correct, wrong, skipped);
  }
  function remark(p) {
    if (p >= 90) return "Bahut badhiya! Aapki taiyaari uttam hai.";
    if (p >= 70) return "Achha pradarshan! Thoda aur abhyas karke ise aur behtar banayein.";
    if (p >= 40) return "Theek hai. Jin sawaalon mein galti hui, unhe dobara padhein.";
    return "Abhyas jaari rakhein. Notes padhkar is test ko dobara dein.";
  }
  function showResult(score, total, percent, correct, wrong, skipped) {
    var review = cur.questions.map(function (q, i) {
      var a = answers[i];
      var verdict = a === null ? '<span class="verdict skip">Uttar nahi diya</span>' : (a === q.a ? '<span class="verdict ok">✔ Sahi</span>' : '<span class="verdict bad">✘ Galat</span>');
      var opts = q.o.map(function (op, j) {
        var cls = "";
        if (j === q.a) cls = " correct";
        else if (a === j) cls = " wrong";
        return '<div class="option' + cls + '"><span class="ol">' + LETTERS[j] + '</span><span>' + T.esc(op) + (j === q.a ? ' <strong>(Sahi uttar)</strong>' : (a === j ? ' <strong>(Aapka uttar)</strong>' : '')) + '</span></div>';
      }).join("");
      return '<div class="q-card"><div class="quiz-top" style="margin-bottom:.5rem"><strong>Sawaal ' + (i + 1) + '</strong>' + verdict + '</div><p class="q-text">' + T.esc(q.q) + '</p><div class="options">' + opts + '</div><div class="exp"><strong>Explanation:</strong> ' + T.esc(q.e) + '</div></div>';
    }).join("");
    resultView.innerHTML = '<div class="score-hero"><h2>' + T.esc(cur.title) + ' – Result</h2>' +
      '<div class="score-ring" style="--p:' + percent + '"><div>' + percent + '%</div></div>' +
      '<p style="font-size:1.3rem;margin-bottom:.3rem"><strong>Score: ' + score + ' / ' + total + '</strong></p><p style="margin:0">' + remark(percent) + '</p></div>' +
      '<div class="grid grid-3" style="margin-bottom:1.4rem"><div class="stat"><strong style="color:var(--ok)">' + correct + '</strong><span>Sahi</span></div><div class="stat"><strong style="color:var(--bad)">' + wrong + '</strong><span>Galat</span></div><div class="stat"><strong>' + skipped + '</strong><span>Chhode gaye</span></div></div>' +
      '<div class="quiz-nav" style="justify-content:center;margin-bottom:1.6rem"><button class="btn btn-gold" type="button" data-retry="' + cur.id + '">Dobara test dein</button><button class="btn btn-navy" type="button" data-back>Sabhi Tests &amp; Performance</button></div>' +
      '<h2 style="font-size:1.3rem">Answer Review</h2><div class="review">' + review + '</div>';
    quizView.classList.add("hidden"); resultView.classList.remove("hidden");
    window.scrollTo({ top: resultView.offsetTop - 90, behavior: "smooth" });
  }
  resultView.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-retry")) startTest(b.getAttribute("data-retry"));
    if (b.hasAttribute("data-back")) { resultView.classList.add("hidden"); listView.classList.remove("hidden"); renderList(); window.scrollTo({ top: 0 }); }
  });
  document.getElementById("tests-list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-start]"); if (b) startTest(b.getAttribute("data-start"));
  });

  renderList();
  var want = new URLSearchParams(location.search).get("test");
  if (want) startTest(want);
})();
