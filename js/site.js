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
      toggle.setAttribute("aria-label", open ? "Menu band karein" : "Menu kholein");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Notices (generic, non-dated)
  var NOTICES = [
    { icon: "🎓", title: "Admission enquiry ke liye WhatsApp karein", text: 'Class 9–12, CBSE, Bihar Board, JEE Foundation aur NEET ke admission ki jaankari ke liye WhatsApp karein: <a href="' + WA + '" target="_blank" rel="noopener">96533 18038</a> ya <a href="enquiry.html">Enquiry Form</a> bharein.' },
    { icon: "📚", title: "Naye notes Telegram group par", text: 'Academy ke naye notes aur study material Telegram academy group par share kiye jaate hain. <a href="' + TG + '" target="_blank" rel="noopener">Telegram group join karein</a>.' },
    { icon: "📝", title: "Weekly Test", text: "Academy mein Weekly Test liya jaata hai, jisse students ki taiyaari ka niyamit moolyaankan hota hai." },
    { icon: "💬", title: "24×7 Doubts Facility", text: 'Padhai ke dauraan koi bhi doubt ho to WhatsApp par poochh sakte hain: <a href="' + WA + '" target="_blank" rel="noopener">96533 18038</a>.' },
    { icon: "🧪", title: "Online Practice Tests", text: 'Website par practice tests uplabdh hain – turant result aur answer review ke saath. <a href="tests.html">Test Series shuru karein</a>.' },
    { icon: "📸", title: "Instagram par judein", text: 'Updates ke liye follow karein: <a href="https://www.instagram.com/momentum.academy.bihar/" target="_blank" rel="noopener">@momentum.academy.bihar</a> aur <a href="https://www.instagram.com/nadeemshahbaz15/" target="_blank" rel="noopener">@nadeemshahbaz15</a>.' }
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
