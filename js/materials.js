/* Study materials class filter */
(function () {
  "use strict";
  var tabs = document.querySelectorAll("[data-mat-filter] .tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var f = t.getAttribute("data-filter");
      tabs.forEach(function (x) { x.setAttribute("aria-selected", x === t ? "true" : "false"); });
      document.querySelectorAll(".mat-group").forEach(function (g) {
        g.classList.toggle("hidden", !(f === "all" || g.getAttribute("data-class") === f));
      });
    });
  });
})();
