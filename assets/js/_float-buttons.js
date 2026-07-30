// , sidebar, buttonshow
document.addEventListener('DOMContentLoaded', function() {
    const topBtn = document.getElementById('back-to-top');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const readingProgress = document.getElementById('reading-progress');
    const immersiveMode = document.getElementById('immersive-mode');
    const danmakuMode = document.getElementById('danmaku-mode');
    const body = document.body;
    const html = document.documentElement;
    const fabSettings = document.getElementById('fab-settings');
    const fabContainer = document.querySelector('.floating-buttons');
  
    // Initializebuttonstate
    function initButtons() {
      // button
      const buttons = [topBtn, fabSettings, sidebarToggle, themeToggle, readingProgress, immersiveMode, danmakuMode];
      buttons.forEach(function(btn){ 
        if (btn) {
          btn.style.display = 'flex';
        }
      });
      
      // state (Setbutton; extra CSS )
      if (fabContainer) {
        fabContainer.classList.remove('fab-open');
      }
    }
  
    // show/hidebuttonUpdate
    function handleScroll() {
      const scrollY = window.scrollY;
      const shouldShow = scrollY > 300;
      const hasClass = body.classList.contains('scrolled');
      
      if (shouldShow && !hasClass) {
        body.classList.add('scrolled');
      } else if (!shouldShow && hasClass) {
        body.classList.remove('scrolled');
      }
      
      // Update
      updateReadingProgress();
    }
    
    // CalculateUpdate
    function updateReadingProgress() {
      if (!readingProgress) return;
      
      // Getpageheightcurrentposition
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Calculate
      const scrollableDistance = documentHeight - windowHeight;
      
      // Calculate (1-100)
      let progress = 0;
      if (scrollableDistance > 0) {
        progress = Math.round((scrollTop / scrollableDistance) * 100);
        // 1-100
        progress = Math.max(1, Math.min(100, progress));
      } else {
        // pagecontent, show100
        progress = 100;
      }
      
      // Updateshow
      const progressNumber = readingProgress.querySelector('.progress-number');
      if (progressNumber) {
        progressNumber.textContent = progress;
      }
    }
  
    // Source comment translated from the original theme
    function setupBackToTop() {
      if (!topBtn) return;
      
      // Checkstate
      handleScroll();
      
      // Source comment translated from the original theme
      window.addEventListener('scroll', handleScroll);
      
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Setbutton/button
    function setupFabToggle(){
      if (!fabSettings || !fabContainer) return;
      
      fabSettings.addEventListener('click', function(){
        fabContainer.classList.toggle('fab-open');
      });
    }
  
    // sidebar
    function setupSidebarToggle() {
      if (!sidebarToggle) return;
      
      // Checklocalsidebarstate
      const sidebarState = localStorage.getItem('sidebar-hidden');
      if (sidebarState === 'true') {
        body.classList.add('sidebar-hidden');
        updateSidebarIcon(true);
      }
  
      sidebarToggle.addEventListener('click', () => {
        const isHidden = body.classList.toggle('sidebar-hidden');
        localStorage.setItem('sidebar-hidden', isHidden);
        updateSidebarIcon(isHidden);
      });
    }
  
    // Updatesidebarbutton
    function updateSidebarIcon(isHidden) {
      // FontAwesome
      const icon = sidebarToggle.querySelector('i');
      if (icon) {
        if (isHidden) {
          icon.className = 'fas fa-columns';
          sidebarToggle.title = 'Show sidebar';
        } else {
          icon.className = 'fas fa-times';
          sidebarToggle.title = 'Hide sidebar';
        }
      }
      
      // SVG
      const svg = sidebarToggle.querySelector('svg');
      if (svg) {
        if (isHidden) {
          // showsidebar ()
          svg.innerHTML = '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line>';
          sidebarToggle.title = 'Show sidebar';
        } else {
          // hidesidebar ()
          svg.innerHTML = '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line>';
          sidebarToggle.title = 'Hide sidebar';
        }
      }
    }
  
    // Source comment translated from the original theme
    function setupThemeToggle() {
      if (!themeToggle) return;
      
      // Initialize
      initTheme();
      
      // Click event
      themeToggle.addEventListener('click', () => {
        toggleTheme();
      });
    }
  
    // Initialize
    function initTheme() {
      // localGet
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      let currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
      
      // Source comment translated from the original theme
      applyTheme(currentTheme);
    }
  
    // Updatecommentscolor
    function updateCommentColors(theme) {
      const textColor = theme === 'dark' ? '#fff' : '#000';
      const inputColor = theme === 'dark' ? '#fff' : '#000'; // Set
      
      // Updatepagecomments
      const messageCommentSection = document.querySelector('.message-comment-section');
      if (messageCommentSection) {
        const textElements = messageCommentSection.querySelectorAll('p, span, div, li, td, th');
        textElements.forEach(el => {
          // Update, linkbuttoncolor
          if (!el.closest('a') && !el.closest('button') && !el.closest('input') && !el.closest('textarea') && !el.closest('.atk-submit')) {
            el.style.color = textColor;
          }
        });
        // Updatecontainercolor
        messageCommentSection.style.color = textColor;
        
        // Updatecolor
        const inputs = messageCommentSection.querySelectorAll('input, textarea, .atk-input, .atk-textarea');
        inputs.forEach(input => {
          input.style.color = inputColor;
        });
      }
      
      // Updatecomments ()
      const artalkComment = document.querySelector('article.post #artalk-comment');
      if (artalkComment) {
        const textElements = artalkComment.querySelectorAll('p, span, div, li, td, th');
        textElements.forEach(el => {
          // Update, linkbuttoncolor
          if (!el.closest('a') && !el.closest('button') && !el.closest('input') && !el.closest('textarea') && !el.closest('.atk-submit')) {
            el.style.color = textColor;
          }
        });
        // Updatecontainercolor
        artalkComment.style.color = textColor;
        
        // Updatecolor
        const inputs = artalkComment.querySelectorAll('input, textarea, .atk-input, .atk-textarea');
        inputs.forEach(input => {
          input.style.color = inputColor;
        });
      }
      
      // Updatecomments (page, article.post)
      const allArtalkComments = document.querySelectorAll('#artalk-comment');
      allArtalkComments.forEach(commentEl => {
        // article.post ()
        if (commentEl.closest('article.post')) {
          return;
        }
        
        const textElements = commentEl.querySelectorAll('p, span, div, li, td, th');
        textElements.forEach(el => {
          // Update, linkbuttoncolor
          if (!el.closest('a') && !el.closest('button') && !el.closest('input') && !el.closest('textarea') && !el.closest('.atk-submit')) {
            el.style.color = textColor;
          }
        });
        // Updatecontainercolor
        commentEl.style.color = textColor;
        
        // Updatecolor
        const inputs = commentEl.querySelectorAll('input, textarea, .atk-input, .atk-textarea');
        inputs.forEach(input => {
          input.style.color = inputColor;
        });
      });
    }
    
    // Updatecommentscolor (loadcontent)
    function updateCommentColorsDelayed(theme) {
      // Source comment translated from the original theme
      updateCommentColors(theme);
      
      // , contentload
      setTimeout(() => updateCommentColors(theme), 100);
      setTimeout(() => updateCommentColors(theme), 500);
      setTimeout(() => updateCommentColors(theme), 1000);
    }
    
    // Toggle theme
    function toggleTheme() {
      // Source comment translated from the original theme
      const currentTheme = html.getAttribute('data-theme') || 
                          html.getAttribute('theme') || 
                          (document.body.classList.contains('dark') ? 'dark' : 'light');
      
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      // Getcurrent
      applyTheme(newTheme);
      
      // Source comment translated from the original theme
      localStorage.setItem('theme', newTheme);
    }
  
    // Savelocal
    function applyTheme(theme) {
      // Source comment translated from the original theme
      html.setAttribute('data-theme', theme);
      html.setAttribute('theme', theme);
      
      // Set
      if (theme === 'dark') {
        document.body.classList.add('dark');
        document.body.classList.remove('light');
      } else {
        document.body.classList.add('light');
        document.body.classList.remove('dark');
      }
      
      // Source comment translated from the original theme
      updateThemeIcon(theme);
      
      // Updatebutton
      updateCommentColorsDelayed(theme);
    }
    
    // Updatecommentscolor
    document.addEventListener('pjax:complete', function() {
      const currentTheme = html.getAttribute('data-theme') || 'light';
      updateCommentColorsDelayed(currentTheme);
    });
    
    // PJAX Updatecommentscolor
    function setupCommentColorObserver() {
      const messageCommentSection = document.querySelector('.message-comment-section');
      const artalkComment = document.querySelector('article.post #artalk-comment');
      
      const observer = new MutationObserver(function(mutations) {
        const currentTheme = html.getAttribute('data-theme') || 'light';
        updateCommentColors(currentTheme);
      });
      
      if (messageCommentSection) {
        observer.observe(messageCommentSection, {
          childList: true,
          subtree: true
        });
      }
      
      if (artalkComment) {
        observer.observe(artalkComment, {
          childList: true,
          subtree: true
        });
      }
    }
    
    // Listen forcommentscontent, Updatecolor
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupCommentColorObserver);
    } else {
      setupCommentColorObserver();
    }
    
    // Initializecommentscolor
    document.addEventListener('pjax:complete', function() {
      setTimeout(setupCommentColorObserver, 100);
    });
  
    // PJAX Set
    function updateThemeIcon(theme) {
      // Updatebutton
      const icon = themeToggle.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'fas fa-sun';
          themeToggle.title = 'Switch to light mode';
        } else {
          icon.className = 'fas fa-moon';
          themeToggle.title = 'Switch to dark mode';
        }
      }
      
      // FontAwesome
      const svg = themeToggle.querySelector('svg');
      if (svg) {
        if (theme === 'dark') {
          // SVG
          svg.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
          themeToggle.title = 'Switch to light mode';
        } else {
          // ()
          svg.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
          themeToggle.title = 'Switch to dark mode';
        }
      }
    }
  
    // (dark mode)
    function setupImmersiveMode() {
      if (!immersiveMode) return;
      
      // Source comment translated from the original theme
      const immersiveState = localStorage.getItem('immersive-mode');
      if (immersiveState === 'true') {
        body.classList.add('immersive-mode');
      }
      
      immersiveMode.addEventListener('click', () => {
        const isImmersive = body.classList.toggle('immersive-mode');
        localStorage.setItem('immersive-mode', isImmersive);
      });
    }
  
    // Checklocalstate
    function init() {
      initButtons();
      setupBackToTop();
      setupSidebarToggle();
      setupThemeToggle();
      setupImmersiveMode();
      setupFabToggle();
      
      // Initialize
      setTimeout(() => {
        handleScroll();
      }, 100);
    }
  
    init();
  });
  
  // state
  window.addEventListener('load', function() {
    const body = document.body;
    const scrollY = window.scrollY;
    
    if (scrollY > 300) {
      body.classList.add('scrolled');
    }
  });