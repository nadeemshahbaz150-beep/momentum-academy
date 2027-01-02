/* =========================================================================
   The Momentum Academy — Paid Test Series: anti-sharing protections
   1) Watermark (student name • passcode • phone) over the test runner
   2) Per-student seeded shuffle of objective question order (display only)
   3) No text selection / copy / cut / right-click / long-press on the test area
   4) Blur + notice when the student leaves the tab/app, with a switch counter
   Used by class10-test-series.js, bseb-class10-test-series.js, bseb-class12-test-series.js.
   Scoring, Answers_JSON, timers, date lock, passcode and one-attempt logic are untouched:
   the shuffle only changes the DISPLAY order; answers stay stored by original index.
   ========================================================================= */
(function (global) {
  "use strict";

  var WRAP_ID = "pts-runner-wrap";
  var CONTENT_ID = "pts-runner-content";

  var st = {
    active: false,
    submitted: false,
    switches: 0,
    away: false,
    hiddenByVisibility: false,
    fileDialogUntil: 0,
    student: null,
  };

  // ---------- seeded PRNG (FNV-1a hash + mulberry32) ----------
  function hashStr(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** Display order: order[displayPos] = original question index. Stable for the same passcode + testId. */
  function order(passcode, testId, n, extra) {
    var arr = [];
    for (var i = 0; i < n; i++) arr.push(i);
    var seed = String(passcode || "").trim().toUpperCase() + "|" + String(testId || "") + (extra ? "|" + extra : "");
    var rnd = mulberry32(hashStr(seed));
    for (var k = n - 1; k > 0; k--) {
      var j = Math.floor(rnd() * (k + 1));
      var tmp = arr[k]; arr[k] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function identity(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    return a;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function injectStyle() {
    if (document.getElementById("tma-as-style")) return;
    var css = ""
      + "#" + WRAP_ID + ".tma-as-active, #" + WRAP_ID + ".tma-as-active *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;}"
      + "#" + WRAP_ID + ".tma-as-active input, #" + WRAP_ID + ".tma-as-active textarea, #" + WRAP_ID + ".tma-as-active [contenteditable]{-webkit-user-select:text!important;user-select:text!important;}"
      + "#" + WRAP_ID + " .tma-as-watermark{position:fixed;inset:0;z-index:30;pointer-events:none;background-repeat:repeat;}"
      + "#" + WRAP_ID + " .tma-as-blur-overlay{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:1.2rem;background:rgba(11,29,58,.55);}"
      + "#" + WRAP_ID + " .tma-as-blur-box{max-width:460px;background:#fff;border:3px solid #F2C46D;border-radius:16px;padding:1.3rem 1.4rem;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.35);color:#0B1D3A;}"
      + "#" + WRAP_ID + " .tma-as-blur-box h3{margin:0 0 .5rem;color:#b91c1c;font-size:1.15rem;}"
      + "#" + WRAP_ID + " .tma-as-blur-box p{margin:.3rem 0;font-size:.98rem;}"
      + "#" + WRAP_ID + ".tma-as-blurred #" + CONTENT_ID + "{filter:blur(14px);-webkit-filter:blur(14px);}"
      + "#" + WRAP_ID + " .tma-as-switch-badge{display:inline-block;margin-left:.5rem;padding:.15rem .55rem;border-radius:999px;background:rgba(255,255,255,.14);font-size:.78rem;font-weight:700;color:#FDE68A;}";
    var el = document.createElement("style");
    el.id = "tma-as-style";
    el.textContent = css;
    document.head.appendChild(el);
  }

  function wrap() { return document.getElementById(WRAP_ID); }

  function watermarkDataUri(text) {
    var safe = esc(text);
    var w = Math.max(260, Math.round(text.length * 9.2) + 40);
    var h = 150;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">'
      + '<g transform="rotate(-28 ' + (w / 2) + ' ' + (h / 2) + ')" fill="#0B1D3A" fill-opacity="0.10" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700">'
      + '<text x="' + (w / 2) + '" y="' + (h / 2 - 14) + '" text-anchor="middle">' + safe + '</text>'
      + '<text x="' + (w / 2) + '" y="' + (h / 2 + 30) + '" text-anchor="middle">' + safe + '</text>'
      + '</g></svg>';
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
  }

  function watermarkText(student) {
    var parts = [];
    if (student && student.name) parts.push(String(student.name).trim());
    if (student && student.passcode) parts.push(String(student.passcode).trim().toUpperCase());
    if (student && student.phone) parts.push(String(student.phone).trim());
    return parts.join(" • ");
  }

  function ensureWatermark() {
    var w = wrap();
    if (!w || !st.active) return;
    var wm = w.querySelector(".tma-as-watermark");
    if (!wm) {
      wm = document.createElement("div");
      wm.className = "tma-as-watermark";
      wm.setAttribute("aria-hidden", "true");
      w.appendChild(wm);
    }
    wm.style.backgroundImage = watermarkDataUri(watermarkText(st.student));
    wm.setAttribute("data-wm-text", watermarkText(st.student));
  }

  function updateBadge() {
    var w = wrap();
    if (!w) return;
    var timer = document.getElementById("pts-runner-timer");
    var badge = w.querySelector(".tma-as-switch-badge");
    if (!st.active || st.switches === 0) { if (badge) badge.remove(); return; }
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "tma-as-switch-badge";
      if (timer && timer.parentNode) timer.parentNode.insertBefore(badge, timer.nextSibling);
      else w.appendChild(badge);
    }
    badge.textContent = "Tab switch: " + st.switches;
  }

  function showBlur() {
    var w = wrap();
    if (!w) return;
    w.classList.add("tma-as-blurred");
    var ov = w.querySelector(".tma-as-blur-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "tma-as-blur-overlay";
      ov.setAttribute("role", "alertdialog");
      w.appendChild(ov);
    }
    ov.innerHTML = '<div class="tma-as-blur-box"><h3>⚠ Test paused</h3>'
      + '<p><strong>Test ke beech app ya tab mat badliye. Ye record ho raha hai.</strong></p>'
      + '<p>Wapas test par aaiye — test apne aap phir dikhne lagega.</p>'
      + '<p style="font-weight:700">App/tab badalne ki ginti: <span class="tma-as-count">' + st.switches + '</span></p></div>';
  }

  function clearBlur() {
    var w = wrap();
    if (!w) return;
    w.classList.remove("tma-as-blurred");
    var ov = w.querySelector(".tma-as-blur-overlay");
    if (ov) ov.remove();
  }

  function isRunning() {
    var w = wrap();
    return st.active && !st.submitted && w && !w.classList.contains("hidden");
  }

  function isFileControl(t) {
    if (!t || !t.closest) return false;
    var lab = t.closest('input[type="file"], label');
    if (!lab) return false;
    if (lab.tagName === "INPUT") return true;
    if (lab.querySelector('input[type="file"]')) return true;
    var f = lab.htmlFor && document.getElementById(lab.htmlFor);
    return Boolean(f && f.type === "file");
  }

  function fileDialogOpen() {
    if (Date.now() < st.fileDialogUntil) return true;
    var ae = document.activeElement;
    return Boolean(ae && ae.tagName === "INPUT" && ae.type === "file");
  }

  function markFileDialog() {
    // Camera / gallery can stay open for several minutes while the student photographs pages.
    st.fileDialogUntil = Date.now() + 10 * 60000;
  }

  function leave(fromVisibility) {
    if (!isRunning()) return;
    if (fileDialogOpen()) return; // choosing the handwritten-copy file is not a tab switch
    if (fromVisibility) st.hiddenByVisibility = true;
    if (st.away) return;
    st.away = true;
    st.switches += 1;
    showBlur();
    updateBadge();
  }

  function back() {
    if (!st.away) return;
    if (document.visibilityState === "hidden") return;
    st.away = false;
    st.hiddenByVisibility = false;
    clearBlur();
  }

  function isEditable(t) {
    if (!t || !t.closest) return false;
    return Boolean(t.closest("input, textarea, [contenteditable=''], [contenteditable='true']"));
  }
  function insideRunner(t) {
    var w = wrap();
    return Boolean(st.active && w && t && w.contains(t));
  }

  function blockIfRunner(e) {
    if (!st.active) return;
    var w = wrap();
    if (!w || w.classList.contains("hidden")) return;
    var t = e.target;
    if (t === document || t === document.body || t === document.documentElement) t = w; // selection spanning page
    if (!insideRunner(t)) return;
    if ((e.type === "copy" || e.type === "cut") && isEditable(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
  }

  var listenersBound = false;
  function bindListeners() {
    if (listenersBound) return;
    listenersBound = true;
    ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach(function (type) {
      document.addEventListener(type, blockIfRunner, true);
    });
    document.addEventListener("keydown", function (e) {
      if (!st.active) return;
      var k = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (k === "c" || k === "x" || k === "a" || k === "p" || k === "s" || k === "u")) {
        if (isEditable(e.target) && (k === "c" || k === "x" || k === "a")) return;
        var w = wrap();
        if (w && !w.classList.contains("hidden")) e.preventDefault();
      }
    }, true);
    // Remember when the student opens the file picker / camera for the copy upload.
    // pointerdown/touchstart come BEFORE the picker opens, so the flag is set even if the
    // phone hides the page before the click event fires.
    ["pointerdown", "touchstart", "mousedown", "click"].forEach(function (type) {
      document.addEventListener(type, function (e) {
        if (isFileControl(e.target)) markFileDialog();
      }, true);
    });
    document.addEventListener("cancel", function (e) {
      // Picker closed without choosing: keep a short grace for the return-to-page events.
      if (e.target && e.target.tagName === "INPUT" && e.target.type === "file") st.fileDialogUntil = Date.now() + 5000;
    }, true);
    document.addEventListener("change", function (e) {
      if (e.target && e.target.tagName === "INPUT" && e.target.type === "file") st.fileDialogUntil = Date.now() + 5000;
    }, true);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") leave(true);
      else { back(); }
    });
    global.addEventListener("blur", function () {
      // Ignore blur caused by focus moving into an iframe inside the page.
      setTimeout(function () {
        if (document.visibilityState === "hidden") { leave(true); return; }
        if (!document.hasFocus()) leave(false);
      }, 0);
    });
    global.addEventListener("focus", function () { back(); });
    global.addEventListener("pageshow", function () { back(); });
  }

  function start(student) {
    injectStyle();
    bindListeners();
    st.active = true;
    st.submitted = false;
    st.switches = 0;
    st.away = false;
    st.hiddenByVisibility = false;
    st.student = student || {};
    var w = wrap();
    if (w) w.classList.add("tma-as-active");
    clearBlur();
    ensureWatermark();
    updateBadge();
  }

  function submitted() {
    st.submitted = true;
    st.away = false;
    clearBlur();
    ensureWatermark(); // keep watermark on the result / copy-upload screen
  }

  function stop() {
    st.active = false;
    st.submitted = false;
    st.away = false;
    clearBlur();
    var w = wrap();
    if (w) {
      w.classList.remove("tma-as-active");
      var wm = w.querySelector(".tma-as-watermark");
      if (wm) wm.remove();
      var badge = w.querySelector(".tma-as-switch-badge");
      if (badge) badge.remove();
    }
  }

  global.TMAAntiShare = {
    order: order,
    identity: identity,
    start: start,
    submitted: submitted,
    stop: stop,
    tabSwitches: function () { return st.switches; },
    watermarkText: function () { return watermarkText(st.student); },
  };
})(window);
