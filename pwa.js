/* Installability and offline readiness only. Never modifies character data. */
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const status = document.createElement('div');
  status.id = 'pwaStatus'; status.setAttribute('role', 'status');
  const anchor = document.querySelector('.offline-status');
  if (anchor) anchor.after(status);
  let phase = 'preparing';
  const messages = {
    preparing: ['Preparando modo sin conexión…', 'Preparing offline mode…'],
    ready: ['Aplicación lista sin conexión', 'App ready offline'],
    error: ['Modo sin conexión no disponible', 'Offline mode unavailable'],
    update: ['Actualización lista: cierra y vuelve a abrir la app.', 'Update ready: close and reopen the app.']
  };
  function paint() { status.textContent = messages[phase][document.documentElement.lang.startsWith('en') ? 1 : 0]; status.dataset.state = phase; }
  function setPhase(next) { phase = next; paint(); }
  paint();
  new MutationObserver(paint).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  navigator.serviceWorker.register('./service-worker.js', {scope:'./', updateViaCache:'none'}).then(reg => {
    function watch(worker) {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) setPhase('update');
        if (worker.state === 'redundant' && !navigator.serviceWorker.controller) setPhase('error');
      });
    }
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    return navigator.serviceWorker.ready.then(() => setPhase(reg.waiting ? 'update' : 'ready'));
  }).catch(err => { console.warn('Stormlight offline setup:', err); setPhase(navigator.serviceWorker.controller ? 'ready' : 'error'); });
})();
