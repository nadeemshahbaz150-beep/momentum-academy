/* Enquiry form -> opens WhatsApp with prefilled details */
(function () {
  "use strict";
  var T = window.TMA;
  var form = document.getElementById("enquiry-form");
  if (!form) return;
  var WA_NUMBER = "919653318038";
  var courseSel = document.getElementById("e-course");
  var pre = new URLSearchParams(location.search).get("course");
  if (pre && courseSel.querySelector('option[value="' + pre.replace(/[^a-z0-9\-]/gi, "") + '"]')) courseSel.value = pre;

  function setErr(id, msg) {
    var el = document.getElementById(id); var e = document.querySelector('[data-err-for="' + id + '"]');
    if (e) e.textContent = msg || "";
    if (el) { if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); }
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("e-name").value.trim();
    var phoneRaw = document.getElementById("e-phone").value.trim();
    var phone = T.normalizePhone(phoneRaw);
    var cls = document.getElementById("e-class").value;
    var course = courseSel.options[courseSel.selectedIndex] ? courseSel.options[courseSel.selectedIndex].text : "";
    var msg = document.getElementById("e-msg").value.trim();
    var st = document.getElementById("enquiry-status");
    ["e-name", "e-phone", "e-class", "e-course"].forEach(function (id) { setErr(id); });
    st.innerHTML = "";
    var ok = true, firstBad = null;
    function bad(id) { ok = false; if (!firstBad) firstBad = document.getElementById(id); }
    if (name.length < 2) { setErr("e-name", "Kripya student ka naam likhein."); bad("e-name"); }
    if (!phoneRaw) { setErr("e-phone", "Kripya phone number likhein."); bad("e-phone"); }
    else if (!T.validPhone(phone)) { setErr("e-phone", "Sahi 10 ank ka Indian mobile number likhein (6, 7, 8 ya 9 se shuru)."); bad("e-phone"); }
    if (!cls) { setErr("e-class", "Kripya class chunein."); bad("e-class"); }
    if (!courseSel.value) { setErr("e-course", "Kripya course chunein."); bad("e-course"); }
    if (!ok) { firstBad.focus(); return; }

    var lines = [
      "Namaste Sir, The Momentum Academy mein admission/enquiry ke liye:",
      "Naam: " + name,
      "Phone: " + phone,
      "Class: " + cls,
      "Preferred Course: " + course
    ];
    if (msg) lines.push("Message: " + msg);
    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    var w = window.open(url, "_blank", "noopener");
    st.innerHTML = '<div class="alert alert-ok"><strong>Dhanyavaad, ' + T.esc(name) + '!</strong> Aapki enquiry WhatsApp par taiyaar hai. WhatsApp mein <strong>Send</strong> dabayein taaki enquiry academy (96533 18038) tak pahunch jaaye.' +
      (w ? "" : ' Agar WhatsApp apne aap nahi khula, to <a href="' + url + '" target="_blank" rel="noopener"><strong>yahan click karke WhatsApp kholein</strong></a>.') + "</div>";
  });
})();
