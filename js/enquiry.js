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
    if (name.length < 2) { setErr("e-name", "Please enter the student's name."); bad("e-name"); }
    if (!phoneRaw) { setErr("e-phone", "Please enter your phone number."); bad("e-phone"); }
    else if (!T.validPhone(phone)) { setErr("e-phone", "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8 or 9)."); bad("e-phone"); }
    if (!cls) { setErr("e-class", "Please select your class."); bad("e-class"); }
    if (!courseSel.value) { setErr("e-course", "Please select a course."); bad("e-course"); }
    if (!ok) { firstBad.focus(); return; }

    var lines = [
      "Hello Sir, I would like to enquire about admission at The Momentum Academy:",
      "Name: " + name,
      "Phone: " + phone,
      "Class: " + cls,
      "Preferred Course: " + course
    ];
    if (msg) lines.push("Message: " + msg);
    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    var w = window.open(url, "_blank", "noopener");
    st.innerHTML = '<div class="alert alert-ok"><strong>Thank you, ' + T.esc(name) + '!</strong> Your enquiry is ready on WhatsApp. Please press <strong>Send</strong> in WhatsApp so that your enquiry reaches the academy (96533 18038).' +
      (w ? "" : ' If WhatsApp did not open automatically, <a href="' + url + '" target="_blank" rel="noopener"><strong>click here to open WhatsApp</strong></a>.') + "</div>";
  });
})();
