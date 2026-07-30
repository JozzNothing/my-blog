// ===== poststylessettings =====

// settingscolorSetCSS
function initPinnedStyle() {
  // window.siteConfigload
  if (typeof window.siteConfig === 'undefined') {
    // settingsload,
    setTimeout(initPinnedStyle, 50);
    return;
  }
  
  const config = window.siteConfig || {};
  
  // Setcolor
  if (config.pinnedIconColor) {
    document.documentElement.style.setProperty('--pinned-icon-color', config.pinnedIconColor);
  }
  
  if (config.pinnedTextColor) {
    document.documentElement.style.setProperty('--pinned-text-color', config.pinnedTextColor);
  }
  
  // dark modecolor (settings)
  if (config.pinnedIconColorDark) {
    document.documentElement.style.setProperty('--pinned-icon-color-dark', config.pinnedIconColorDark);
  }
  
  if (config.pinnedTextColorDark) {
    document.documentElement.style.setProperty('--pinned-text-color-dark', config.pinnedTextColorDark);
  }
}

// pageloadInitialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPinnedStyle);
} else {
  initPinnedStyle();
}

// (PJAX)
window.initPinnedStyle = initPinnedStyle;

