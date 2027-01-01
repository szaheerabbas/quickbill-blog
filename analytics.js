// QuickBill blog traffic counter (Google Analytics 4).
// ONE step: paste your Measurement ID between the quotes below, e.g. "G-ABC123XYZ".
// Until an ID is pasted, this file does nothing — no tracking, no errors.
var GA_MEASUREMENT_ID = "";

if (GA_MEASUREMENT_ID) {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);
}
