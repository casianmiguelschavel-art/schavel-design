/* Botón fijo de WhatsApp en todas las páginas. Para cambiar el número, edita PHONE (con prefijo 34, sin espacios). */
(function () {
  var PHONE = "34611534215";
  var TEXT = "Hola, he visto vuestra web y me interesa recuperar socios para mi gimnasio";
  window.SD_WA = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(TEXT);

  function add() {
    var st = document.createElement("style");
    st.textContent = ".sd-wa{position:fixed;right:16px;bottom:16px;z-index:40;display:flex;align-items:center;gap:8px;min-height:52px;padding:12px 18px 12px 14px;border-radius:999px;background:#1fa855;color:#fff;font:600 16px Barlow,system-ui,sans-serif;text-decoration:none;box-shadow:0 12px 28px -10px rgba(0,0,0,.45)}.sd-wa:hover{background:#178c46}.sd-wa:focus-visible{outline:3px solid #e5332a;outline-offset:2px}.sd-wa svg{width:24px;height:24px;flex:none}@media(max-width:480px){.sd-wa span{display:none}.sd-wa{padding:14px}}@media print{.sd-wa{display:none}}";
    document.head.appendChild(st);
    var a = document.createElement("a");
    a.className = "sd-wa";
    a.href = window.SD_WA;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Escríbenos por WhatsApp");
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.4Z"/></svg><span>WhatsApp</span>';
    a.addEventListener("click", function () { if (window.sdTrack) window.sdTrack("click_whatsapp"); });
    document.body.appendChild(a);
    document.querySelectorAll("[data-wa]").forEach(function (el) { el.href = window.SD_WA; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
  else add();
})();
