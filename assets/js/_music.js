// ===== music player ( MetingJS) =====

/* * * MetingJS music playerInitializeRender * JavaScriptcode * * : * - , QQ, , , * - , list, , search, * - local * - customAPI */

// Initialize (, MetingJS)
window.initMusicPlayers = function() {
  // MetingJS customInitialize
  // Initializecode
  
};

// pageloadCheckmusic player
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.initMusicPlayers);
} else {
  window.initMusicPlayers();
}
