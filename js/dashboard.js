/* Student dashboard (requires demo login) */
(function () {
  "use strict";
  var T = window.TMA, TESTS = window.TMA_TESTS || [];
  var sess = T.readJSON("tma_session_v1", null);
  if (!sess || !sess.mobile) { location.replace("login.html?next=dashboard.html"); return; }
  var users = T.readJSON("tma_users_v1", {});
  var u = users[sess.mobile] || { name: sess.name, cls: "" };
  var first = String(u.name || "Student").trim().split(/\s+/)[0];
  document.getElementById("dash-greet").textContent = "Welcome, " + first + "!";
  document.getElementById("dash-sub").textContent = "Your notes, tests, announcements and progress – all in one place.";
  document.getElementById("dash-class").textContent = (u.cls ? u.cls + " • " : "") + "Mobile: " + String(sess.mobile).replace(/^(\d{2})\d{6}(\d{2})$/, "$1******$2");
  document.title = "Dashboard – " + first + " | The Momentum Academy";

  document.getElementById("logout-btn").addEventListener("click", function () {
    try { localStorage.removeItem("tma_session_v1"); } catch (e) {}
    location.href = "login.html";
  });

  var arr = T.readJSON("tma_attempts_v1_" + sess.mobile, []);
  var total = arr.length;
  var avg = total ? Math.round(arr.reduce(function (s, a) { return s + a.percent; }, 0) / total) : 0;
  var best = total ? Math.max.apply(null, arr.map(function (a) { return a.percent; })) : 0;
  var done = {}; arr.forEach(function (a) { done[a.testId] = true; });
  document.getElementById("dash-stats").innerHTML =
    '<div class="stat"><strong>' + total + '</strong><span>Tests taken</span></div>' +
    '<div class="stat"><strong>' + Object.keys(done).length + ' / ' + TESTS.length + '</strong><span>Different tests completed</span></div>' +
    '<div class="stat"><strong>' + (total ? avg + "%" : "–") + '</strong><span>Average score</span></div>' +
    '<div class="stat"><strong>' + (total ? best + "%" : "–") + '</strong><span>Best score</span></div>';

  var prog = document.getElementById("dash-progress");
  if (!total) {
    prog.innerHTML = '<p class="muted">You have not taken any test yet. Take your first practice test and see your progress here.</p><a class="btn btn-gold btn-sm" href="tests.html">Start the Test Series</a>';
  } else {
    prog.innerHTML = TESTS.map(function (t) {
      var b = null; arr.forEach(function (a) { if (a.testId === t.id && (b === null || a.percent > b)) b = a.percent; });
      return '<div class="bar-row"><span>' + T.esc(t.title) + '</span><div class="bar"><span style="width:' + (b || 0) + '%"></span></div><span>' + (b === null ? "–" : b + "%") + '</span></div>';
    }).join("") + '<p class="hint mt-1">Your best score in each test (percent).</p>';
  }

  document.getElementById("dash-tests").innerHTML = TESTS.map(function (t) {
    var b = null; arr.forEach(function (a) { if (a.testId === t.id && (b === null || a.percent > b)) b = a.percent; });
    return '<li><span><strong>' + T.esc(t.title) + '</strong><br><span class="hint">' + t.questions.length + ' questions' + (b !== null ? ' • Best: ' + b + '%' : '') + '</span></span><a class="btn btn-navy btn-sm" href="tests.html?test=' + t.id + '">' + (b !== null ? 'Retake' : 'Take test') + '</a></li>';
  }).join("");

  var hist = document.getElementById("dash-history");
  if (!total) hist.innerHTML = '<p class="muted" style="margin:0">No results available yet.</p>';
  else hist.innerHTML = '<table class="result-table"><thead><tr><th>Test</th><th>Score</th><th>Percentage</th><th>Date &amp; Time</th></tr></thead><tbody>' + arr.slice().reverse().slice(0, 8).map(function (a) {
    var d = a.date; try { d = new Date(a.date).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) {}
    return '<tr><td>' + T.esc(a.title) + '</td><td>' + a.score + ' / ' + a.total + '</td><td>' + a.percent + '%</td><td>' + d + '</td></tr>';
  }).join("") + '</tbody></table>';
})();
