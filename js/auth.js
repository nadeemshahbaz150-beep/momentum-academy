/* Demo authentication using localStorage only. Nothing is sent to any server. */
(function () {
  "use strict";
  var T = window.TMA;
  var USERS = "tma_users_v1", SESSION = "tma_session_v1";

  // Simple non-cryptographic hash – demo only, so the demo password is not kept as plain text.
  function hash(str) {
    var h1 = 0x811c9dc5, h2 = 0x01000193;
    for (var i = 0; i < str.length; i++) {
      h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ str.charCodeAt(i), 0x5bd1e995) >>> 0;
    }
    return h1.toString(16) + h2.toString(16);
  }
  function setErr(id, msg) {
    var el = document.getElementById(id); var e = document.querySelector('[data-err-for="' + id + '"]');
    if (e) e.textContent = msg || "";
    if (el) { if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); }
  }
  function status(id, type, html) { var s = document.getElementById(id); if (s) s.innerHTML = html ? '<div class="alert alert-' + type + '">' + html + "</div>" : ""; }
  function nextUrl() {
    var n = new URLSearchParams(location.search).get("next");
    return n && /^[a-z0-9_\-]+\.html$/i.test(n) ? n : "dashboard.html";
  }

  document.querySelectorAll(".pw-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var inp = document.getElementById(b.getAttribute("data-pw"));
      var show = inp.type === "password";
      inp.type = show ? "text" : "password";
      b.textContent = show ? "Chhupayein" : "Dikhayein";
    });
  });

  // If already logged in, go to dashboard
  var sess = T.readJSON(SESSION, null);
  if (sess && sess.mobile && (document.getElementById("login-form") || document.getElementById("signup-form"))) {
    location.replace("dashboard.html");
    return;
  }

  var sf = document.getElementById("signup-form");
  if (sf) sf.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("s-name").value.trim();
    var mob = T.normalizePhone(document.getElementById("s-mobile").value);
    var cls = document.getElementById("s-class").value;
    var p1 = document.getElementById("s-pass").value, p2 = document.getElementById("s-pass2").value;
    var ok = true;
    setErr("s-name"); setErr("s-mobile"); setErr("s-class"); setErr("s-pass"); setErr("s-pass2"); status("signup-status");
    if (name.length < 2) { setErr("s-name", "Kripya apna naam likhein."); ok = false; }
    if (!T.validPhone(mob)) { setErr("s-mobile", "Sahi 10 ank ka mobile number likhein."); ok = false; }
    if (!cls) { setErr("s-class", "Kripya class chunein."); ok = false; }
    if (p1.length < 4) { setErr("s-pass", "Password kam se kam 4 akshar ka ho."); ok = false; }
    if (p1 !== p2) { setErr("s-pass2", "Dono password ek jaise nahi hain."); ok = false; }
    if (!ok) return;
    var users = T.readJSON(USERS, {});
    if (users[mob]) { status("signup-status", "err", 'Is mobile number se account pehle se bana hai. <a href="login.html"><strong>Login karein</strong></a>.'); return; }
    users[mob] = { name: name, mobile: mob, cls: cls, pass: hash(mob + ":" + p1), created: new Date().toISOString() };
    if (!T.writeJSON(USERS, users)) { status("signup-status", "err", "Is browser mein data save nahi ho paaya. Kripya browser storage (cookies/site data) allow karein."); return; }
    T.writeJSON(SESSION, { mobile: mob, name: name });
    status("signup-status", "ok", "Account ban gaya! Dashboard khul raha hai…");
    setTimeout(function () { location.href = "dashboard.html"; }, 600);
  });

  var lf = document.getElementById("login-form");
  if (lf) lf.addEventListener("submit", function (e) {
    e.preventDefault();
    var mob = T.normalizePhone(document.getElementById("l-mobile").value);
    var p = document.getElementById("l-pass").value;
    setErr("l-mobile"); setErr("l-pass"); status("login-status");
    var ok = true;
    if (!T.validPhone(mob)) { setErr("l-mobile", "Sahi 10 ank ka mobile number likhein."); ok = false; }
    if (!p) { setErr("l-pass", "Kripya password likhein."); ok = false; }
    if (!ok) return;
    var users = T.readJSON(USERS, {});
    var u = users[mob];
    if (!u) { status("login-status", "err", 'Is device par is mobile number ka account nahi mila. <a href="signup.html"><strong>Signup karein</strong></a>.'); return; }
    if (u.pass !== hash(mob + ":" + p)) { status("login-status", "err", "Password sahi nahi hai. Kripya dobara try karein."); return; }
    T.writeJSON(SESSION, { mobile: mob, name: u.name });
    status("login-status", "ok", "Login safal! Dashboard khul raha hai…");
    setTimeout(function () { location.href = nextUrl(); }, 400);
  });
})();
