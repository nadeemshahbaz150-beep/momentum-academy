/* Shared site behaviour: mobile menu, notices, footer year, auth-aware nav */
(function () {
  "use strict";
  var WA = "https://wa.me/919653318038";
  var TG = "https://t.me/+6mEbJQVB19U2NjY1";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
  }


  // Class 10 Tests dropdown menu
  document.querySelectorAll(".nav-dropdown").forEach(function (dd) {
    var btn = dd.querySelector(".nav-dropdown-btn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var open = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav-dropdown.open").forEach(function (dd) {
      if (!dd.contains(e.target)) {
        dd.classList.remove("open");
        var btn = dd.querySelector(".nav-dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Notices (generic, non-dated)
  var NOTICES = [
    { icon: "🎓", title: "WhatsApp us for admission enquiries", text: 'For information on admission to Class 9–12, CBSE, Bihar Board, JEE Foundation and NEET, WhatsApp us: <a href="' + WA + '" target="_blank" rel="noopener">96533 18038</a> or fill in the <a href="enquiry.html">Enquiry Form</a>.' },
    { icon: "📚", title: "New notes on the Telegram group", text: 'The academy\'s new notes and study material are shared on the Telegram academy group. <a href="' + TG + '" target="_blank" rel="noopener">Join the Telegram group</a>.' },
    { icon: "📝", title: "Weekly Test", text: "Weekly Tests are conducted at the academy to regularly assess students' preparation." },
    { icon: "💬", title: "24×7 Doubts Facility", text: 'If you have any doubt while studying, you can ask on WhatsApp: <a href="' + WA + '" target="_blank" rel="noopener">96533 18038</a>.' },
    { icon: "🧪", title: "Online Practice Tests", text: 'Practice tests are available on the website, with instant results and answer review. <a href="tests.html">Start the Test Series</a>.' },
    { icon: "📸", title: "Connect with us on Instagram", text: 'Follow us for updates: <a href="https://www.instagram.com/momentum.academy.bihar/" target="_blank" rel="noopener">@momentum.academy.bihar</a> and <a href="https://www.instagram.com/nadeemshahbaz15/" target="_blank" rel="noopener">@nadeemshahbaz15</a>.' }
  ];
  window.TMA_NOTICES = NOTICES;
  document.querySelectorAll("[data-notices]").forEach(function (box) {
    var limit = parseInt(box.getAttribute("data-limit") || "0", 10) || NOTICES.length;
    box.innerHTML = NOTICES.slice(0, limit).map(function (n) {
      return '<article class="notice"><div class="n-ico" aria-hidden="true">' + n.icon + '</div><div><h3>' + n.title + '</h3><p>' + n.text + '</p></div></article>';
    }).join("");
  });

  // Auth-aware nav link
  window.TMA = window.TMA || {};
  window.TMA.readJSON = function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  window.TMA.writeJSON = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  window.TMA.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  window.TMA.normalizePhone = function (p) {
    var d = String(p || "").replace(/[^\d+]/g, "");
    if (d.indexOf("+91") === 0) d = d.slice(3);
    else if (d.indexOf("91") === 0 && d.length === 12) d = d.slice(2);
    else if (d.indexOf("0") === 0 && d.length === 11) d = d.slice(1);
    return d;
  };
  window.TMA.validPhone = function (p) { return /^[6-9]\d{9}$/.test(window.TMA.normalizePhone(p)); };

  var session = window.TMA.readJSON("tma_session_v1", null);
  if (session && session.mobile) {
    document.querySelectorAll("[data-auth-link]").forEach(function (a) { a.setAttribute("href", "dashboard.html"); a.textContent = "My Dashboard"; });
  }
})();
