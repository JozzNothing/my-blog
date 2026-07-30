/* * * typewriter - Mode2 title * Mode2 enable */

function initTypewriter() {
  // Check whether this is enabledtypewriter
  const typewriterEnabled = window.siteConfig?.typewriterEnable === 'true';
  const homeBigImageEnabled = window.siteConfig?.homeBigImageEnabled === 'true';
  const homeBigImageMode = window.siteConfig?.homeBigImageMode || 'mode1';
  
  // , enable, Mode2 enabletypewriter
  if (!typewriterEnabled || !homeBigImageEnabled || homeBigImageMode !== 'mode2') {
    return;
  }
  
  // Source comment translated from the original theme
  if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
    return;
  }
  
  const subtitleElement = document.querySelector('.home-big-image-mode2 .home-big-image-subtitle');
  if (!subtitleElement) return;
  
  // Read settings
  const speed = parseInt(window.siteConfig?.typewriterSpeed || '100', 10);
  const delay = parseInt(window.siteConfig?.typewriterDelay || '1000', 10);
  const showCursor = window.siteConfig?.typewriterCursor === 'true';
  const loop = window.siteConfig?.typewriterLoop === 'true';
  
  // Get
  const originalText = subtitleElement.textContent;
  
  // Source comment translated from the original theme
  subtitleElement.textContent = '';
  
  // Addstyles
  if (showCursor) {
    subtitleElement.classList.add('typewriter-cursor');
  }
  
  let currentIndex = 0;
  let typingTimer = null;
  
  // Source comment translated from the original theme
  function typeNextChar() {
    if (currentIndex < originalText.length) {
      subtitleElement.textContent = originalText.substring(0, currentIndex + 1);
      currentIndex++;
      typingTimer = setTimeout(typeNextChar, speed);
    } else {
      // Source comment translated from the original theme
      if (showCursor && !loop) {
        // , Remove
        setTimeout(() => {
          subtitleElement.classList.remove('typewriter-cursor');
        }, 500);
      } else if (loop) {
        // ,
        setTimeout(() => {
          currentIndex = 0;
          subtitleElement.textContent = '';
          typeNextChar();
        }, delay * 2);
      }
    }
  }
  
  // Source comment translated from the original theme
  setTimeout(() => {
    typeNextChar();
  }, delay);
  
  // Clean up, pjax Clean up
  window.cleanupTypewriter = function() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
  };
}

// Initialize after the page finishes loading
document.addEventListener('DOMContentLoaded', initTypewriter);

// Expose to the global scope for PJAX calls
window.initTypewriter = initTypewriter;

