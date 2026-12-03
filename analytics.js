/* Google Analytics con aviso de cookies.
   Para activarlo, pega tu ID de medición de Google Analytics 4 entre las comillas (empieza por G-).
   Mientras esté vacío no se carga nada y no aparece ningún aviso. */
(function () {
  var GA_ID = "G-2ZDE8PYRWE";
  var KEY = "sd_cookies";

  function load() {
    if (!GA_ID || window.gtag) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  window.sdTrack = function (name, params) { if (window.gtag) window.gtag("event", name, params || {}); };

  function banner() {
    var d = document.createElement("div");
    d.className = "cookie";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-label", "Aviso de cookies");
    d.innerHTML = '<p>Usamos cookies de Google Analytics para saber cuánta gente visita la web y mejorarla. Solo se activan si las aceptas. <a href="privacidad.html">Más información</a></p><div class="row"><button class="ok" type="button">Aceptar</button><button class="no" type="button">Rechazar</button></div>';
    d.querySelector(".ok").addEventListener("click", function () { save("yes"); d.remove(); load(); });
    d.querySelector(".no").addEventListener("click", function () { save("no"); d.remove(); });
    document.body.appendChild(d);
  }

  window.sdCookies = function () { save(""); if (GA_ID) banner(); };

  function start() {
    var v = read();
    if (v === "yes") load();
    else if (v !== "no" && GA_ID) banner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
