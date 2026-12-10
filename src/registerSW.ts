/** Registriert den leichtgewichtigen Service Worker relativ zum Base-Path (/salamanca-reisefuehrer/). */
export function registerServiceWorker(base: string = import.meta.env.BASE_URL) {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {
      /* Offline-Funktion ist optional – App funktioniert auch ohne. */
    });
  });
}
