/* ==============================================================
   pagolocal.xyz · Contador de visitas propio (sin cookies).
   Envía al backend: página, idioma, procedencia, ancho de pantalla
   y, si se entra con un enlace personalizado (?c=codigo), ese código.
   No guarda nada que identifique a la persona; respeta "No rastrear"
   y Global Privacy Control. Para medir otra página basta con añadir:
     <script src="visitas.js" defer></script>
   ============================================================== */
(function () {
  var URL_API = 'https://localpay-backend-production.up.railway.app/api/web/visita';
  if (!/(^|\.)pagolocal\.xyz$/.test(location.hostname)) return;          // ni en local ni en copias
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  var qs = new URLSearchParams(location.search);
  var c = (qs.get('c') || '').toLowerCase();
  try {
    if (c) sessionStorage.setItem('lp_web_c', c); else c = sessionStorage.getItem('lp_web_c') || '';
  } catch (e) {}

  // Quitamos ?c= de la barra de direcciones para que no se comparta reenviando el enlace.
  if (qs.has('c') && history.replaceState) {
    qs.delete('c');
    var resto = qs.toString();
    history.replaceState(null, '', location.pathname + (resto ? '?' + resto : '') + location.hash);
  }

  function enviar(evento) {
    var datos = {
      e: evento,
      p: location.pathname,
      r: document.referrer || '',
      l: (document.documentElement.lang || 'es').slice(0, 2) === 'ca' ? 'va' : (document.documentElement.lang || 'es').slice(0, 2),
      w: window.innerWidth,
      c: c || undefined,
      us: qs.get('utm_source') || undefined,
      um: qs.get('utm_medium') || undefined,
      uc: qs.get('utm_campaign') || undefined
    };
    var cuerpo = JSON.stringify(datos);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(URL_API, new Blob([cuerpo], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(URL_API, { method: 'POST', body: cuerpo, keepalive: true, mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  // Esperamos a que web.js haya puesto el idioma.
  setTimeout(function () { enviar('vista'); }, 300);

  // Clics en "Solicitar demo" y "Avísame cuando salga" (enlaces de email).
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (/demo/i.test(h)) enviar('clic_demo');
    else if (/Av%C3%ADsame|avisame/i.test(h)) enviar('clic_aviso');
  });
})();
