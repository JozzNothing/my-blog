// ===== (Butterfly) =====

(function() {
  'use strict';
  
  // Initialize
  function initMobileNavigation() {
    // Check
    if (window.innerWidth > 768) return;
    
    // CreateGetbutton
    let navButton = document.querySelector('.mobile-nav-button');
    if (!navButton) {
      navButton = document.createElement('button');
      navButton.className = 'mobile-nav-button';
      navButton.innerHTML = '<span></span><span></span><span></span>';
      navButton.setAttribute('aria-label', '菜单');
      
      // header
      const header = document.querySelector('.site-header');
      if (header) {
        header.appendChild(navButton);
      }
    }
    
    // CreateGet
    let overlay = document.querySelector('.mobile-nav-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'mobile-nav-overlay';
      document.body.appendChild(overlay);
    }
    
    // Get
    const navMain = document.querySelector('.site-nav-main');
    if (!navMain) return;
    
    // state
    navMain.classList.remove('mobile-nav-open', 'mobile-open');
    navButton.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // buttonClick event
    navButton.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleNav();
    });
    
    // Click event
    overlay.addEventListener('click', closeNav);
    
    // Source comment translated from the original theme
    function toggleNav() {
      navButton.classList.toggle('active');
      navMain.classList.toggle('mobile-nav-open');
      overlay.classList.toggle('active');
      
      if (navMain.classList.contains('mobile-nav-open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
    
    // Source comment translated from the original theme
    function closeNav() {
      navButton.classList.remove('active');
      navMain.classList.remove('mobile-nav-open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    // Source comment translated from the original theme
    const dropdownItems = document.querySelectorAll('.nav-item-dropdown');
    
    dropdownItems.forEach(item => {
      const link = item.querySelector('.nav-link-main');
      
      if (link) {
        // RemoveClick event ()
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        
        // AddClick event
        newLink.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          
          // Source comment translated from the original theme
          dropdownItems.forEach(otherItem => {
            if (otherItem !== item) {
              otherItem.classList.remove('mobile-open');
            }
          });
          
          // current
          item.classList.toggle('mobile-open');
        });
      }
    });
    
    // link
    const navLinks = navMain.querySelectorAll('.nav-link-main, .nav-dropdown-link');
    navLinks.forEach(link => {
      // link
      if (!link.closest('.nav-item-dropdown') || link.classList.contains('nav-dropdown-link')) {
        link.addEventListener('click', function() {
          // , animation
          setTimeout(closeNav, 200);
        });
      }
    });
  }
  
  // Clean up
  function cleanupMobile() {
    // Removebutton
    const navButton = document.querySelector('.mobile-nav-button');
    if (navButton) {
      navButton.remove();
    }
    
    // Remove
    const overlay = document.querySelector('.mobile-nav-overlay');
    if (overlay) {
      overlay.remove();
    }
    
    // Restorebody
    document.body.style.overflow = '';
    
    // Removemobile-openmobile-nav-open
    const openItems = document.querySelectorAll('.mobile-open, .mobile-nav-open');
    openItems.forEach(item => {
      item.classList.remove('mobile-open', 'mobile-nav-open');
    });
    
    // Removeactive
    const activeItems = document.querySelectorAll('.mobile-nav-button.active, .mobile-nav-overlay.active');
    activeItems.forEach(item => item.classList.remove('active'));
  }
  
  // Initializehide/show
  function initHeaderScrollBehavior() {
    // Check
    if (window.innerWidth > 768) return;
    
    const header = document.querySelector('.site-header');
    if (!header) return;
    
    let lastScrollTop = 0;
    let scrollThreshold = 10; // Source comment translated from the original theme
    let isScrolling = false;
    
    function handleScroll() {
      if (isScrolling) return;
      
      isScrolling = true;
      requestAnimationFrame(() => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        // state
        if (currentScroll > 50) {
          header.classList.add('header-scrolled');
        } else {
          header.classList.remove('header-scrolled');
        }
        
        // show
        if (currentScroll <= 100) {
          document.body.classList.add('at-top');
          header.classList.remove('header-hidden');
          header.classList.add('header-visible');
        } else {
          document.body.classList.remove('at-top');
          
          // hide
          if (currentScroll > lastScrollTop + scrollThreshold) {
            header.classList.add('header-hidden');
            header.classList.remove('header-visible');
          }
          // show
          else if (currentScroll < lastScrollTop - scrollThreshold) {
            header.classList.remove('header-hidden');
            header.classList.add('header-visible');
          }
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
        isScrolling = false;
      });
    }
    
    // Source comment translated from the original theme
    let scrollTimer;
    window.addEventListener('scroll', function() {
      if (scrollTimer) {
        clearTimeout(scrollTimer);
      }
      scrollTimer = setTimeout(handleScroll, 10);
    }, { passive: true });
    
    // state
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    if (currentScroll <= 100) {
      document.body.classList.add('at-top');
    }
    if (currentScroll > 50) {
      header.classList.add('header-scrolled');
    }
  }
  
  // Initializepostsidebarbutton
  function initMobileToc() {
    // Check
    if (window.innerWidth > 768) return;
    
    // showsidebarbutton (sidebarshowfooter)
    // URL,
    const currentPath = window.location.pathname;
    const isHomePage = currentPath === '/' || 
                       currentPath === '/index.html' ||
                       currentPath.startsWith('/page/');
    
    if (isHomePage) return;
    
    // Checksidebar
    const asideRight = document.querySelector('.site-aside-right');
    if (!asideRight) return;
    
    // Checksidebarcontent (component)
    const hasContent = asideRight.querySelector('.aside-card, .toc-content, .toc-widget, .aside-title');
    if (!hasContent) return;
    
    // CreateGetsidebarbutton
    let sidebarButton = document.querySelector('.mobile-toc-button');
    if (!sidebarButton) {
      sidebarButton = document.createElement('button');
      sidebarButton.className = 'mobile-toc-button floating-btn';
      // SVG , floatingbutton
      sidebarButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>';
      sidebarButton.setAttribute('aria-label', 'Contents');
      
      // www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>';
      const floatingButtons = document.querySelector('.floating-buttons');
      if (floatingButtons) {
        floatingButtons.appendChild(sidebarButton);
      } else {
        // Addbuttoncontainer
        document.body.appendChild(sidebarButton);
      }
    }
    
    // button, Addbody
    const popupMode = (window.siteConfig && window.siteConfig.mobileTocPopupMode) || 'sidebar';
    
    // Getsettings
    let tocOverlay = document.querySelector('.mobile-toc-overlay');
    if (!tocOverlay) {
      tocOverlay = document.createElement('div');
      tocOverlay.className = 'mobile-toc-overlay';
      document.body.appendChild(tocOverlay);
    }
    
    // CreateGet
    let tocOnlyContainer = null;
    if (popupMode === 'toc-only') {
      tocOnlyContainer = document.querySelector('.mobile-toc-only-container');
      if (!tocOnlyContainer) {
        tocOnlyContainer = document.createElement('div');
        tocOnlyContainer.className = 'mobile-toc-only-container';
        document.body.appendChild(tocOnlyContainer);
      }
      
      // table of contents: Createtable of contentspopupcontainer (sidebarstyles)
      // containerCreate, Updatecontent (PJAXcontent)
      tocOnlyContainer.innerHTML = '';
      
      // containercontent
      const tocCard = asideRight.querySelector('.toc-card, .toc-widget, [class*="toc"]');
      if (tocCard) {
        const tocClone = tocCard.cloneNode(true);
        // sidebartable of contentscontent
        const closeBtn = document.createElement('button');
        closeBtn.className = 'mobile-toc-only-close';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.setAttribute('aria-label', 'Close');
        tocOnlyContainer.appendChild(closeBtn);
        tocOnlyContainer.appendChild(tocClone);
      }
    } else {
      // Addbuttontable of contentscontainer (sidebarbuttonposition)
      let closeButton = asideRight.querySelector('.mobile-toc-close');
      if (!closeButton) {
        closeButton = document.createElement('button');
        closeButton.className = 'mobile-toc-close';
        closeButton.innerHTML = '<i class="fas fa-times"></i>';
        closeButton.setAttribute('aria-label', 'Close');
        asideRight.insertBefore(closeButton, asideRight.firstChild);
      }
    }
    
    // : CreateGetbutton
    const newSidebarButton = sidebarButton.cloneNode(true);
    sidebarButton.parentNode.replaceChild(newSidebarButton, sidebarButton);
    sidebarButton = newSidebarButton;
    
    const newTocOverlay = tocOverlay.cloneNode(true);
    tocOverlay.parentNode.replaceChild(newTocOverlay, tocOverlay);
    tocOverlay = newTocOverlay;
    
    // RemoveListen for ()
    function closePopup() {
      // Source comment translated from the original theme
      const currentPopupMode = (window.siteConfig && window.siteConfig.mobileTocPopupMode) || 'sidebar';
      
      if (currentPopupMode === 'toc-only') {
        // Getcurrent (PJAXsettings)
        const container = document.querySelector('.mobile-toc-only-container');
        if (container) {
          container.classList.remove('mobile-toc-only-open');
        }
      } else {
        // table of contents: table of contentscontainer (Get)
        const aside = document.querySelector('.site-aside-right');
        if (aside) aside.classList.remove('mobile-toc-open');
      }
      const overlay = document.querySelector('.mobile-toc-overlay');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    // : sidebar
    // Bind eventsListen for
    sidebarButton.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // table of contentsbuttonClick event -
      const currentPopupMode = (window.siteConfig && window.siteConfig.mobileTocPopupMode) || 'sidebar';
      
      if (currentPopupMode === 'toc-only') {
        // Getcurrent (PJAXsettings)
        let container = document.querySelector('.mobile-toc-only-container');
        if (!container) {
          // table of contents: Getcontainer (PJAX)
          container = document.createElement('div');
          container.className = 'mobile-toc-only-container';
          document.body.appendChild(container);
        }
        
        // container, Create
        // containerCreate, Updatecontent (PJAXcontent)
        container.innerHTML = '';
        
        // containercontent
        const currentAsideRight = document.querySelector('.site-aside-right');
        if (currentAsideRight) {
          const tocCard = currentAsideRight.querySelector('.toc-card, .toc-widget, [class*="toc"]');
          if (tocCard) {
            const tocClone = tocCard.cloneNode(true);
            // sidebartable of contentscontent
            const closeBtn = document.createElement('button');
            closeBtn.className = 'mobile-toc-only-close';
            closeBtn.innerHTML = '<i class="fas fa-times"></i>';
            closeBtn.setAttribute('aria-label', 'Close');
            container.appendChild(closeBtn);
            container.appendChild(tocClone);
            
            // Addbuttontable of contentscontainer
            closeBtn.addEventListener('click', function(e) {
              e.preventDefault();
              e.stopPropagation();
              closePopup();
            });
            
            // button
            const tocLinks = container.querySelectorAll('.toc-content a, .toc-widget a');
            tocLinks.forEach(link => {
              link.addEventListener('click', function(e) {
                setTimeout(closePopup, 300);
              });
            });
          }
        }
        
        const isOpen = container && container.classList.contains('mobile-toc-only-open');
        if (isOpen) {
          closePopup();
        } else {
          if (container) {
            container.classList.add('mobile-toc-only-open');
          }
          const overlay = document.querySelector('.mobile-toc-overlay');
          if (overlay) overlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      } else {
        // table of contentslink
        const aside = document.querySelector('.site-aside-right');
        const isOpen = aside && aside.classList.contains('mobile-toc-open');
        if (isOpen) {
          closePopup();
        } else {
          if (aside) aside.classList.add('mobile-toc-open');
          const overlay = document.querySelector('.mobile-toc-overlay');
          if (overlay) overlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }
    });
    
    // Source comment translated from the original theme
    tocOverlay.addEventListener('click', function(e) {
      closePopup();
    });
    
    // Click event
    if (popupMode === 'toc-only') {
      // buttonClick event (, Create)
      if (tocOnlyContainer) {
        const tocOnlyCloseBtn = tocOnlyContainer.querySelector('.mobile-toc-only-close');
        if (tocOnlyCloseBtn) {
          // table of contents: table of contentscontainerbutton
          const newCloseBtn = tocOnlyCloseBtn.cloneNode(true);
          tocOnlyCloseBtn.parentNode.replaceChild(newCloseBtn, tocOnlyCloseBtn);
          newCloseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closePopup();
          });
        }
        
        // RemoveListen for ()
        const tocOnlyLinks = tocOnlyContainer.querySelectorAll('.toc-content a, .toc-widget a');
        tocOnlyLinks.forEach(link => {
          link.addEventListener('click', function(e) {
            setTimeout(closePopup, 300);
          });
        });
        
        // table of contentslink
        tocOnlyContainer.addEventListener('click', function(e) {
          e.stopPropagation();
        });
      }
    } else {
      // table of contentscontainerClick event
      const closeButton = asideRight.querySelector('.mobile-toc-close');
      if (closeButton) {
        // : sidebarbutton
        const newCloseButton = closeButton.cloneNode(true);
        closeButton.parentNode.replaceChild(newCloseButton, closeButton);
        newCloseButton.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          closePopup();
        });
      }
      
      // RemoveListen for ()
      asideRight.addEventListener('click', function(e) {
        e.stopPropagation();
      });
      
      // sidebarClick event
      const tocLinks = asideRight.querySelectorAll('.toc-content a, .toc-widget a');
      tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          setTimeout(closePopup, 300);
        });
      });
    }
  }
  
  // table of contentslink
  function cleanupMobileToc() {
    const tocButton = document.querySelector('.mobile-toc-button');
    if (tocButton) {
      tocButton.remove();
    }
    
    const tocOverlay = document.querySelector('.mobile-toc-overlay');
    if (tocOverlay) {
      tocOverlay.remove();
    }
    
    const closeButton = document.querySelector('.mobile-toc-close');
    if (closeButton) {
      closeButton.remove();
    }
    
    const tocOnlyContainer = document.querySelector('.mobile-toc-only-container');
    if (tocOnlyContainer) {
      tocOnlyContainer.remove();
    }
    
    const asideRight = document.querySelector('.site-aside-right');
    if (asideRight) {
      asideRight.classList.remove('mobile-toc-open');
    }
  }
  
  // Clean uptable of contents
  function cleanupHeaderScrollBehavior() {
    document.body.classList.remove('at-top');
    const header = document.querySelector('.site-header');
    if (header) {
      header.classList.remove('header-hidden', 'header-visible', 'header-scrolled');
    }
  }
  
  // Clean up
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (window.innerWidth > 768) {
        // Source comment translated from the original theme
        cleanupMobile();
        cleanupHeaderScrollBehavior();
        cleanupMobileToc();
      } else {
        // , Clean up
        cleanupMobile();
        cleanupHeaderScrollBehavior();
        cleanupMobileToc();
        initMobileNavigation();
        initHeaderScrollBehavior();
        initMobileToc();
      }
    }, 250);
  });
  
  // , Reinitialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initMobileNavigation();
      initHeaderScrollBehavior();
      initMobileToc();
    });
  } else {
    initMobileNavigation();
    initHeaderScrollBehavior();
    initMobileToc();
  }
  
  // pageloadInitialize
  window.initMobileNavigation = initMobileNavigation;
  window.cleanupMobile = cleanupMobile;
  window.initHeaderScrollBehavior = initHeaderScrollBehavior;
  window.cleanupHeaderScrollBehavior = cleanupHeaderScrollBehavior;
  window.initMobileToc = initMobileToc;
  window.cleanupMobileToc = cleanupMobileToc;
  
})();

