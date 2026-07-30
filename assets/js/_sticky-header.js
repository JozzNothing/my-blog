/* * * * page */

function initStickyHeader() {
  // Check whether this is enabledsticky header
  if (!window.siteConfig || !window.siteConfig.stickyHeader) {
    return;
  }
  
  const header = document.querySelector('.site-header');
  if (!header) return;
  
  let lastScrollTop = 0;
  let headerHeight = header.offsetHeight;
  
  function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // CheckMode2show
    const isMode2Active = document.querySelector('.home-big-image-mode2.active') || 
                          document.body.classList.contains('home-big-image-active');
    
    // Mode2,
    if (isMode2Active) {
      if (header.classList.contains('sticky')) {
        header.classList.remove('sticky');
        document.body.classList.remove('header-fixed');
      }
      return;
    }
    
    // height,
    if (scrollTop > headerHeight) {
      if (!header.classList.contains('sticky')) {
        header.classList.add('sticky');
        document.body.classList.add('header-fixed');
      }
    } else {
      // ,
      if (header.classList.contains('sticky')) {
        header.classList.remove('sticky');
        document.body.classList.remove('header-fixed');
      }
    }
    
    lastScrollTop = scrollTop;
  }
  
  // requestAnimationFrame
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }
  
  // Listen for scroll events
  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Clean up
  window.cleanupStickyHeader = function() {
    window.removeEventListener('scroll', onScroll);
    header.classList.remove('sticky');
    document.body.classList.remove('header-fixed');
  };
}

// Initialize after the page finishes loading
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStickyHeader);
} else {
  initStickyHeader();
}

// Expose to the global scope for PJAX calls
window.initStickyHeader = initStickyHeader;

