// page
document.addEventListener('DOMContentLoaded', function() {
  // randomcolor
  const randomColors = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57',
    '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
    '#10ac84', '#ee5a24', '#0984e3', '#a29bfe', '#fd79a8'
  ];

  // tagsAddrandombackground
  const linkTags = document.querySelectorAll('.link-tag');
  linkTags.forEach(tag => {
    const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)];
    tag.style.backgroundColor = randomColor;
  });

  // hover
  const linkCards = document.querySelectorAll('.link-card');
  
  linkCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.02)';
      this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.06)';
    });

    // Click event
    card.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  });

  // imageloaderror
  const linkAvatars = document.querySelectorAll('.link-avatar img');
  
  linkAvatars.forEach(img => {
    // imageloadfailed, default
    img.addEventListener('error', function() {
      this.src = '/img/avatar.png';
      this.alt = '默认头像';
    });
    
    // load
    if ('loading' in HTMLImageElement.prototype) {
      img.loading = 'lazy';
    }
  });

  // comments
  const commentSection = document.querySelector('.comment-section');
  if (commentSection) {
    const scrollToComment = document.createElement('button');
    scrollToComment.textContent = '前往Comments';
    scrollToComment.className = 'scroll-to-comment-btn';
    scrollToComment.style.cssText = `
      display: block;
      margin: 1.5rem auto;
      padding: 0.6rem 1.2rem;
      background: var(--accent-primary);
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    `;
    
    scrollToComment.addEventListener('mouseenter', function() {
      this.style.background = 'var(--accent-secondary)';
      this.style.transform = 'translateY(-1px)';
    });
    
    scrollToComment.addEventListener('mouseleave', function() {
      this.style.background = 'var(--accent-primary)';
      this.style.transform = 'translateY(0)';
    });
    
    scrollToComment.addEventListener('click', function() {
      commentSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    const linksContainer = document.querySelector('.links-groups');
    if (linksContainer) {
      linksContainer.appendChild(scrollToComment);
    }
  }

  // ()
  const groupTitles = document.querySelectorAll('.group-title');
  
  groupTitles.forEach(title => {
    title.style.cursor = 'pointer';
    title.addEventListener('click', function() {
      const group = this.closest('.links-group');
      const grid = group.querySelector('.links-grid');
      grid.style.display = grid.style.display === 'none' ? 'grid' : 'none';
    });
  });

  // state
  initLinkStatusCheck();
});

/* * * Initializestate * pagelink */
function initLinkStatusCheck() {
  // Checkpage
  if (!document.querySelector('.links-page')) {
    return;
  }

  const linkCards = document.querySelectorAll('.link-card[data-link-url]');
  if (linkCards.length === 0) {
    return;
  }

  // state
  linkCards.forEach((card, index) => {
    // Add,
    setTimeout(() => {
      const url = card.getAttribute('data-link-url');
      if (url) {
        checkLinkStatus(card, url);
      }
    }, index * 150); // 150ms
  });
}

/* * * linkstate * @param {HTMLElement} card - * @param {string} url - URL */
async function checkLinkStatus(card, url) {
  const badge = card.querySelector('.link-status-badge');
  if (!badge) {
    return;
  }

  // ChecklocalStorage
  const storageKey = `link-status-${btoa(url).replace(/[+/=]/g, '')}`;
  const cachedStatus = localStorage.getItem(storageKey);
  
  if (cachedStatus) {
    // ,
    const status = JSON.parse(cachedStatus);
    if (status.timestamp && Date.now() - status.timestamp < 24 * 60 * 60 * 1000) {
      // 24
      updateBadgeStatus(badge, status.status);
      return;
    }
  }

  // , showstate
  badge.setAttribute('data-status', 'checking');
  
  try {
    // HEAD (cors)Getstate
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(url, {
        method: 'HEAD',
        mode: 'cors',  // corsGetstate
        signal: controller.signal,
        cache: 'no-cache'
      });

      clearTimeout(timeoutId);

      // succeededGet, Checkstate
      if (response.ok || response.status === 200) {
        const status = 'normal';
        updateBadgeStatus(badge, status);
        localStorage.setItem(storageKey, JSON.stringify({
          status: status,
          timestamp: Date.now()
        }));
        return;
      } else {
        // state200,
        const status = 'error';
        updateBadgeStatus(badge, status);
        localStorage.setItem(storageKey, JSON.stringify({
          status: status,
          timestamp: Date.now()
        }));
        return;
      }
    } catch (corsError) {
      // CORSfailed, no-cors (Getstate, )
      clearTimeout(timeoutId);
      
      // GETlink
      const testController = new AbortController();
      const testTimeoutId = setTimeout(() => testController.abort(), 5000);
      
      try {
        const testResponse = await fetch(url, {
          method: 'GET',
          mode: 'no-cors',  // no-corsCORS, Getstate
          signal: testController.signal,
          cache: 'no-cache'
        });
        
        clearTimeout(testTimeoutId);
        
        // no-cors, , link
        // Getstate, link ()
        const status = 'normal';
        updateBadgeStatus(badge, status);
        localStorage.setItem(storageKey, JSON.stringify({
          status: status,
          timestamp: Date.now()
        }));
      } catch (testError) {
        // no-corsfailed,
        clearTimeout(testTimeoutId);
        const status = 'error';
        updateBadgeStatus(badge, status);
        localStorage.setItem(storageKey, JSON.stringify({
          status: status,
          timestamp: Date.now()
        }));
      }
    }
  } catch (error) {
    // failed (, error),
    const status = 'error';
    updateBadgeStatus(badge, status);
    
    localStorage.setItem(storageKey, JSON.stringify({
      status: status,
      timestamp: Date.now()
    }));
  }
}

/* * * Updatestateshow * @param {HTMLElement} badge - state * @param {string} status - state: checking/normal/error */
function updateBadgeStatus(badge, status) {
  badge.setAttribute('data-status', status);
  
  const statusText = badge.querySelector('.status-text');
  if (statusText) {
    if (status === 'normal') {
      statusText.textContent = '';
      statusText.style.display = 'none';
    } else if (status === 'error') {
      statusText.textContent = '异常';
    } else {
      statusText.textContent = 'Checking';
    }
  }
}

// Source comment translated from the original theme
export { };