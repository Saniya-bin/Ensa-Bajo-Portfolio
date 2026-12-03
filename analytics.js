// Visitor statistics with GoatCounter (no cookies, no personal data). Dashboard: https://ensa-bajo.goatcounter.com
// Besides page views it records: CV downloads, email / LinkedIn / phone clicks, the language the page was shown in,
// language switches, and how far down the page visitors read.
(function () {
  var SITE = "https://ensa-bajo.goatcounter.com/count";
  if (location.protocol === "file:") return;                       // don't count local previews
  window.goatcounter = {endpoint: SITE};
  var sc = document.createElement("script");
  sc.async = true; sc.src = "https://gc.zgo.at/count.js"; sc.dataset.goatcounter = SITE;
  document.head.appendChild(sc);

  var queue = [];
  function ev(path, title) {
    var send = function () { window.goatcounter.count({path: path, title: title || path, event: true}); };
    if (window.goatcounter && window.goatcounter.count) send(); else queue.push(send);
  }
  sc.onload = function () { queue.splice(0).forEach(function (f) { f(); }); };

  // clicks that matter
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a, .lang-switch [data-lang], .gt-menu [data-gt]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/\.pdf$/i.test(href)) ev("click/cv-download", "Downloaded the CV");
    else if (href.indexOf("mailto:") === 0) ev("click/email", "Clicked email");
    else if (href.indexOf("tel:") === 0) ev("click/phone", "Clicked phone");
    else if (/linkedin\.com/.test(href)) ev("click/linkedin", "Opened LinkedIn");
    else if (a.dataset.lang) ev("lang-switch/" + a.dataset.lang, "Switched language to " + a.dataset.lang);
    else if (a.dataset.gt) ev("lang-switch/" + a.dataset.gt, "Switched language to " + a.dataset.gt);
  }, true);

  // language the page was shown in (set by i18n.js)
  window.addEventListener("load", function () {
    var l = document.documentElement.dataset.shown || "en";
    ev("lang-shown/" + l, "Page shown in " + l);
  });

  // reading depth: which sections were reached
  var seen = {};
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting || seen[e.target.id]) return;
      seen[e.target.id] = 1; ev("section/" + e.target.id, "Reached section: " + e.target.id); io.unobserve(e.target);
    });
  }, {threshold: 0.35});
  document.querySelectorAll("section[id]").forEach(function (s) { io.observe(s); });
})();
