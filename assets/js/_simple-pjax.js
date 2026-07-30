/* * * PJAX * , enable */
(function() {
  'use strict';
  
  // Check whether this is enabledPJAX
  if (window.siteConfig?.pjaxEnabled !== 'true') {
    return;
  }
  
  
  
  let isLoading = false;
  const loadingClass = 'pjax-loading';
  
  // Createload
  function createLoadingIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'simple-pjax-loader';
    indicator.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #4fc3f7, #29b6f6, #03a9f4);
      z-index: 9999;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
    `;
    document.body.appendChild(indicator);
  }
  
  // showload
  function showLoading() {
    if (isLoading) return;
    isLoading = true;
    const loader = document.getElementById('simple-pjax-loader');
    if (loader) {
      loader.style.transform = 'translateX(0)';
    }
    // Addpage
    document.body.classList.add(loadingClass);
  }
  
  // hideload
  function hideLoading() {
    isLoading = false;
    const loader = document.getElementById('simple-pjax-loader');
    if (loader) {
      loader.style.transform = 'translateX(-100%)';
    }
    // Removepage
    setTimeout(() => {
      document.body.classList.remove(loadingClass);
    }, 100);
  }
  
  // Checklink
  function shouldIntercept(link) {
    // Source comment translated from the original theme
    if (link.target === '_blank') return false;
    if (link.download) return false;
    if (link.classList.contains('no-pjax')) return false;
    if (link.href.includes('#')) return false;
    
    // Checklink
    try {
      const url = new URL(link.href);
      return url.origin === window.location.origin;
    } catch {
      return false;
    }
  }
  
  // loadpagecontent ( - , animation)
  async function loadPage(url) {
    if (isLoading) return;
    
    // showload
    showLoading();
    
    // Add (10)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    try {
      // loadpage (, Addanimation)
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // Updatepagetitle
      document.title = doc.title;
      
      // Updatecontent (animation)
      const mainContent = document.querySelector('.site-main');
      const newMainContent = doc.querySelector('.site-main');
      
      if (mainContent && newMainContent) {
        // content, Addanimation
        mainContent.innerHTML = newMainContent.innerHTML;
      }
      
      // Update (table of contentscomponent)
      const rightSidebar = document.querySelector('.site-aside-right');
      const newRightSidebar = doc.querySelector('.site-aside-right');
      
      if (rightSidebar && newRightSidebar) {
        rightSidebar.innerHTML = newRightSidebar.innerHTML;
      }
      
      // UpdateURL
      history.pushState({ pjax: true }, '', url);
      
      // Source comment translated from the original theme
      window.scrollTo({ top: 0, behavior: 'instant' });
      
      // Reinitializepage
      reinitializePage();
      
      // pageload
      document.dispatchEvent(new CustomEvent('pjax:complete', {
        detail: { url: url }
      }));
      
    } catch (error) {
      window.location.href = url;
    } finally {
      hideLoading();
    }
  }
  
  // Bind events
  function bindEvents() {
    // link
    document.addEventListener('click', function(e) {
      const link = e.target.closest('a');
      if (!link) return;
      
      if (shouldIntercept(link)) {
        e.preventDefault();
        loadPage(link.href);
      }
    });
    
    // Source comment translated from the original theme
    window.addEventListener('popstate', function(e) {
      if (e.state && e.state.pjax) {
        loadPage(window.location.href);
      }
    });
  }
  
  // Artalk
  let artalkInstance = null;
  
  // Initializecomments ()
  function initArtalkComment(retryCount = 0, maxRetries = 10) {
    const commentEl = document.getElementById('artalk-comment');
    
    // commentscontainer, Return
    if (!commentEl) {
      return;
    }
    
    // showloadstate
    if (retryCount === 0) {
      commentEl.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;"><i class="fas fa-spinner fa-spin"></i> Loading comments...</p>';
    }
    
    // CheckArtalkload
    if (typeof Artalk === 'undefined') {
      if (retryCount < maxRetries) {
        // Artalkload, 100ms
        setTimeout(() => {
          initArtalkComment(retryCount + 1, maxRetries);
        }, 100);
      } else {
        commentEl.innerHTML = '<p style="color: #f44336; text-align: center; padding: 20px;"><i class="fas fa-exclamation-triangle"></i> Comment system timed out. Please refresh and try again.</p>';
      }
      return;
    }
    
    try {
      // Source comment translated from the original theme
      if (artalkInstance) {
        try {
          artalkInstance.destroy();
        } catch (e) {
          
        }
        artalkInstance = null;
      }
      
      // commentscontainer
      commentEl.innerHTML = '';
      
      // Getcurrent
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const isDarkMode = currentTheme === 'dark';
      
      // ReinitializeArtalk
      artalkInstance = Artalk.init({
        el: '#artalk-comment',
        pageKey: window.location.pathname,
        pageTitle: document.title,
        server: window.siteConfig?.artalkServer || 'https://site.demius.tech',
        site: window.siteConfig?.artalkSite || 'demius',
        placeholder: 'Say something...',
        darkMode: isDarkMode,
        locale: document.documentElement.lang || 'en-US',
        gravatar: { params: 'mp' },
        pagination: { pageSize: 10 },
        emoticons: true,
        heightLimit: 500
      });
      
      
    } catch (error) {
      console.error('PJAX: Comment system initialization failed:', error);
      if (commentEl) {
        commentEl.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">Comments are temporarily unavailable. Please try again later.</p>';
      }
    }
  }
  
  // site.demius.tech',
  function reinitializePage() {
    // Reinitializepage
    const currentPath = getSiteRelativePath();
    const hasHomeBigImage = Boolean(document.getElementById('homeBigImageMode1') || document.getElementById('homeBigImageMode2'));
    const isPaginationPage = hasPathSegmentPrefix(currentPath, 'page');
    const isHomePage = hasHomeBigImage ||
                       currentPath === '/' ||
                       currentPath === '/index.html' ||
                       isPaginationPage;
    const isPostPage = hasPathSegmentPrefix(currentPath, 'posts');
    
    // Updatebodyclass (PJAXUpdatebodytags)
    document.body.classList.remove('home', 'single-post');
    
    // Removebody class
    if (isHomePage) {
      document.body.classList.add('home');
    } else if (isPostPage) {
      document.body.classList.add('single-post');
    }
    
    // Addclass
    setTimeout(() => {
      initArtalkComment();
    }, 200);
    
    // Initializecomments, DOMUpdate
    if (window.initCodeBlocks) window.initCodeBlocks();
    if (window.initImageViewer) window.initImageViewer();
    if (window.initListImages) window.initListImages();
    if (window.initMath) window.initMath();
    if (window.initToc) window.initToc();
    if (window.initSearch) window.initSearch();
    if (window.initComments) window.initComments();
    if (window.initEncryption) window.initEncryption();
    
    // Reinitialize
    if (window.cleanupGallery) {
      window.cleanupGallery();
    }
    if (window.initGallery) {
      window.initGallery();
    }
    
    // Clean upReinitializegallery
    if (window.cleanupStickyHeader) {
      window.cleanupStickyHeader();
    }
    if (window.initStickyHeader) {
      window.initStickyHeader();
    }
    
    // Reinitialize
    if (window.cleanupCarousel) {
      window.cleanupCarousel();
    }
    if (window.initCarousel) {
      window.initCarousel();
    }
    
    // Clean upReinitializecarousel
    if (window.initSeriesPostsCarousel) {
      window.initSeriesPostsCarousel();
    }
    
    // Reinitializepostcarousel
    if (window.initReward) {
      window.initReward();
    }
    
    // Reinitializerewardbutton
    if (window.cleanupTabs) {
      window.cleanupTabs();
    }
    if (window.initTabs) {
      window.initTabs();
    }
    
    // Reinitializetabs
    if (window.cleanupCollapse) {
      window.cleanupCollapse();
    }
    if (window.initCollapse) {
      window.initCollapse();
    }
    
    // Reinitializecontent
    if (window.cleanupTimeline) {
      window.cleanupTimeline();
    }
    if (window.initTimeline) {
      window.initTimeline();
    }
    
    // Reinitializetimeline
    if (window.cleanupMusicPlayers) {
      window.cleanupMusicPlayers();
    }
    if (window.initMusicPlayers) {
      window.initMusicPlayers();
    }
    
    // Reinitializemusic player
    if (window.cleanupReplyVisible) {
      window.cleanupReplyVisible();
    }
    if (window.initReplyVisible) {
      window.initReplyVisible();
    }
    
    // Reinitializecommentscontent
    if (window.cleanupRunningTime) {
      window.cleanupRunningTime();
    }
    if (window.initRunningTime) {
      window.initRunningTime();
    }
    
    // Reinitializerunning timeshow
    if (window.initPinnedStyle) {
      window.initPinnedStyle();
    }
    
    // Reinitializepoststyles
    if (window.setAsideWidth) {
      window.setAsideWidth();
    }
    
    // Setsidebarwidth
    if (window.setFontFamily) {
      window.setFontFamily();
    }
    
    // Set
    if (window.renderTalks) {
      window.renderTalks();
    }
    
    // Reinitializepage
    if (window.initTopAnnouncement) {
      window.initTopAnnouncement();
    }
    
    // Reinitializetop announcement bar
    if (window.cleanupMobile) {
      window.cleanupMobile();
    }
    if (window.cleanupHeaderScrollBehavior) {
      window.cleanupHeaderScrollBehavior();
    }
    if (window.cleanupMobileToc) {
      window.cleanupMobileToc();
    }
    if (window.initMobileNavigation) {
      window.initMobileNavigation();
    }
    if (window.initHeaderScrollBehavior) {
      window.initHeaderScrollBehavior();
    }
    // Reinitialize
    if (window.initMobileToc) {
      // Initializesidebarbutton, DOMload
      let tocInitAttempts = 0;
      const maxAttempts = 5;
      
      function tryInitMobileToc() {
        tocInitAttempts++;
        
        // , DOMRender
        const asideRight = document.querySelector('.site-aside-right');
        const hasContent = asideRight && asideRight.querySelector('.aside-card, .toc-content, .toc-widget, .aside-title');
        
        if (hasContent || tocInitAttempts >= maxAttempts) {
          // Checksidebarcontent
          window.initMobileToc();
        } else {
          // sidebarRender, Initialize
          setTimeout(tryInitMobileToc, 100);
        }
      }
      
      // sidebarRender, 100ms
      setTimeout(tryInitMobileToc, 150);
    }
    
    // 150ms
    if (window.initDataPage) {
      window.initDataPage();
    }
    
    // Reinitializedatapage
    if (window.initFriendsCircle) {
      // Reinitializepage
      setTimeout(() => {
        // DOMsettingsUpdate
        if (document.querySelector('.friends-circle-page')) {
          window.initFriendsCircle();
        }
      }, 150);
    }
    
    // Checkpage, Initialize
    if (window.initDanmaku) {
      window.initDanmaku();
    }
    
    // Reinitializedanmaku
    // Reinitialize
    
    if (isHomePage) {
      
      
      // isHomePage
      const isFirstPage = !isPaginationPage &&
                          (hasHomeBigImage || currentPath === '/' || currentPath === '/index.html');
      if (isFirstPage) {
        // first pagestate
        sessionStorage.setItem('pjaxToHomePage', 'true');
        
        // PJAX
        sessionStorage.removeItem('homeBigImageSwitched');
      }
      
      // state, show
      if (window.cleanupTypewriter) {
        window.cleanupTypewriter();
      }
      // typewriter
      if (typeof initHomeBigImage === 'function') {
        initHomeBigImage();
      }
      // Reinitialize
      if (isFirstPage && window.initTypewriter) {
        window.initTypewriter();
      }
      
      // Reinitializetypewriter (first page)
      setTimeout(() => {
        sessionStorage.removeItem('pjaxToHomePage');
      }, 100);
    }
  }

  function getSiteRelativePath() {
    const path = normalizeSitePath(window.location.pathname);
    const basePath = normalizeSitePath(window.siteConfig && window.siteConfig.siteBasePath);

    if (basePath !== '/' && (path === basePath || path.startsWith(basePath + '/'))) {
      return normalizeSitePath(path.slice(basePath.length));
    }

    return path;
  }

  function normalizeSitePath(path) {
    const normalized = `/${String(path || '').replace(/^\/+/, '')}`.replace(/\/+$/, '');
    return normalized || '/';
  }

  function hasPathSegmentPrefix(path, segment) {
    return path === `/${segment}` || path.startsWith(`/${segment}/`);
  }

  // PJAX
  function init() {
    createLoadingIndicator();
    bindEvents();
  }
  
  // Initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
})();
