// sidebarcomponentInitialize (PJAX)
(function() {
  'use strict';

  // Initializemusic player
  function initMusicPlayers() {
    // MetingJS customInitialize
    // Initializecode, PJAX load
    if (typeof window.Meting !== 'undefined') {
      // MetingJS load, meting-js
      const metingElements = document.querySelectorAll('meting-js:not([data-loaded])');
      if (metingElements.length > 0) {
        // MetingJS Reinitialize
        metingElements.forEach(el => {
          el.setAttribute('data-loaded', 'true');
        });
      }
    }
  }

  // pageloadInitialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMusicPlayers);
  } else {
    initMusicPlayers();
  }

  // PJAX Reinitialize
  document.addEventListener('pjax:complete', function() {
    setTimeout(initMusicPlayers, 100);
  });
})();

