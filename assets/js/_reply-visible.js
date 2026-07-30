// ===== commentscontent =====

// Source comment translated from the original theme
const REPLY_VISIBLE_STORAGE_KEY = 'demius_reply_visible_items';
const REPLY_VISIBLE_PENDING_KEY = 'demius_reply_visible_pending';

// Initializecomments
function initReplyVisible() {
  const containers = document.querySelectorAll('.reply-visible-container');
  
  if (containers.length === 0) return;
  
  // Get
  const viewedItems = getViewedItems();
  
  containers.forEach(container => {
    const id = container.id;
    
    // Check
    if (viewedItems.includes(id)) {
      showContent(container, false);
    }
    
    // buttonClick event
    const button = container.querySelector('.reply-visible-button');
    if (button) {
      button.addEventListener('click', () => handleButtonClick(container));
    }
  });
}

// button
function handleButtonClick(container) {
  const id = container.id;
  
  // Checkcomments
  if (!checkCommentSystem()) {
    // comments, showcontent
    showContent(container, true);
    saveViewedItem(id);
    return;
  }
  
  // Checkcomments
  const commentSection = findCommentSection();
  
  if (commentSection) {
    // comments
    commentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // comments
    commentSection.classList.add('highlight-comment');
    setTimeout(() => {
      commentSection.classList.remove('highlight-comment');
    }, 2000);
    
    // comments
    showNotification('请先发表Comments，Comments成功后即可查看隐藏Content');
    
    // containerID, commentssucceeded
    storePendingUnlock(id);
    
    // Listen forcomments
    startCommentListener(container);
  } else {
    // comments, show
    showContent(container, true);
    saveViewedItem(id);
  }
}

// Checkcomments
function checkCommentSystem() {
  return findCommentSection() !== null;
}

// comments
function findCommentSection() {
  const commentSystems = [
    '#artalk',              // Artalk
    '.artalk',
    '#comments',
    '.comments',
    '#comment-container',
    '.comment-container',
    '#gitalk-container',
    '#disqus_thread',
    '#valine',
    '#twikoo',
    '#waline',
    '#utterances',
    '#giscus'
  ];
  
  for (const selector of commentSystems) {
    const element = document.querySelector(selector);
    if (element) return element;
  }
  
  return null;
}

// Artalk
function showContent(container, animate = true) {
  const mask = container.querySelector('.reply-visible-mask');
  const content = container.querySelector('.reply-visible-content');
  
  if (!mask || !content) return;
  
  container.dataset.visible = 'true';
  
  if (animate) {
    // showcontent
    mask.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    mask.style.opacity = '0';
    mask.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      mask.style.display = 'none';
      content.style.display = 'block';
    }, 300);
  } else {
    mask.style.display = 'none';
    content.style.display = 'block';
  }
}

// Source comment translated from the original theme
function getViewedItems() {
  try {
    const stored = localStorage.getItem(REPLY_VISIBLE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

// Get
function saveViewedItem(id) {
  try {
    const viewedItems = getViewedItems();
    if (!viewedItems.includes(id)) {
      viewedItems.push(id);
      localStorage.setItem(REPLY_VISIBLE_STORAGE_KEY, JSON.stringify(viewedItems));
    }
    // Save
    clearPendingUnlock(id);
  } catch (e) {
    // Source comment translated from the original theme
  }
}

// localStorage failed,
function storePendingUnlock(id) {
  try {
    const pending = getPendingUnlocks();
    if (!pending.includes(id)) {
      pending.push(id);
      localStorage.setItem(REPLY_VISIBLE_PENDING_KEY, JSON.stringify(pending));
    }
  } catch (e) {
    // container
  }
}

// localStorage failed,
function getPendingUnlocks() {
  try {
    const stored = localStorage.getItem(REPLY_VISIBLE_PENDING_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

// Getcontainer
function clearPendingUnlock(id) {
  try {
    let pending = getPendingUnlocks();
    pending = pending.filter(item => item !== id);
    localStorage.setItem(REPLY_VISIBLE_PENDING_KEY, JSON.stringify(pending));
  } catch (e) {
    // Source comment translated from the original theme
  }
}

// localStorage failed,
function startCommentListener(container) {
  const id = container.id;
  
  // Listen forcomments
  if (window.Artalk || document.querySelector('#artalk, .artalk')) {
    listenArtalkComment(container);
    return;
  }
  
  // Artalkcomments
  if (window.gitalk || document.querySelector('#gitalk-container')) {
    listenGitalkComment(container);
    return;
  }
  
  // Gitalk
  if (window.Valine || window.Waline || document.querySelector('#valine, #waline')) {
    listenValineWalineComment(container);
    return;
  }
  
  // Valine/Waline
  if (window.twikoo || document.querySelector('#twikoo')) {
    listenTwikooComment(container);
    return;
  }
  
  // Twikoo
  listenCommentChanges(container);
}

// Listen for: Checkcomments
function listenArtalkComment(container) {
  const id = container.id;
  
  // Listen forArtalkcomments
  const getCommentCount = () => {
    const countEl = document.querySelector('.artalk .atk-comment-count, .artalk [data-comment-count]');
    return countEl ? parseInt(countEl.textContent) || 0 : 0;
  };
  
  let initialCount = getCommentCount();
  
  // Getcomments
  const observer = new MutationObserver(() => {
    const currentCount = getCommentCount();
    if (currentCount > initialCount) {
      // Listen forDOM
      showNotification('Comments成功！Content已Unlock');
      setTimeout(() => {
        showContent(container, true);
        saveViewedItem(id);
      }, 1000);
      observer.disconnect();
    }
  });
  
  const artalkContainer = document.querySelector('#artalk, .artalk');
  if (artalkContainer) {
    observer.observe(artalkContainer, {
      childList: true,
      subtree: true,
      characterData: true
    });
    
    // comments, content
    setTimeout(() => observer.disconnect(), 30000);
  }
}

// 30Listen for
function listenGitalkComment(container) {
  const id = container.id;
  const gitalkContainer = document.querySelector('#gitalk-container');
  
  if (!gitalkContainer) return;
  
  const observer = new MutationObserver(() => {
    const comments = gitalkContainer.querySelectorAll('.gt-comment');
    if (comments.length > 0) {
      showNotification('Comments成功！Content已Unlock');
      setTimeout(() => {
        showContent(container, true);
        saveViewedItem(id);
      }, 1000);
      observer.disconnect();
    }
  });
  
  observer.observe(gitalkContainer, {
    childList: true,
    subtree: true
  });
  
  setTimeout(() => observer.disconnect(), 30000);
}

// Listen forGitalkcomments
function listenValineWalineComment(container) {
  const id = container.id;
  const commentContainer = document.querySelector('#valine, #waline');
  
  if (!commentContainer) return;
  
  let initialCount = commentContainer.querySelectorAll('.vcontent, .wl-content').length;
  
  const observer = new MutationObserver(() => {
    const currentCount = commentContainer.querySelectorAll('.vcontent, .wl-content').length;
    if (currentCount > initialCount) {
      showNotification('Comments成功！Content已Unlock');
      setTimeout(() => {
        showContent(container, true);
        saveViewedItem(id);
      }, 1000);
      observer.disconnect();
    }
  });
  
  observer.observe(commentContainer, {
    childList: true,
    subtree: true
  });
  
  setTimeout(() => observer.disconnect(), 30000);
}

// Listen forValine/Walinecomments
function listenTwikooComment(container) {
  const id = container.id;
  const twikooContainer = document.querySelector('#twikoo');
  
  if (!twikooContainer) return;
  
  let initialCount = twikooContainer.querySelectorAll('.tk-comment').length;
  
  const observer = new MutationObserver(() => {
    const currentCount = twikooContainer.querySelectorAll('.tk-comment').length;
    if (currentCount > initialCount) {
      showNotification('Comments成功！Content已Unlock');
      setTimeout(() => {
        showContent(container, true);
        saveViewedItem(id);
      }, 1000);
      observer.disconnect();
    }
  });
  
  observer.observe(twikooContainer, {
    childList: true,
    subtree: true
  });
  
  setTimeout(() => observer.disconnect(), 30000);
}

// Listen forTwikoocomments
function listenCommentChanges(container) {
  const id = container.id;
  const commentSection = findCommentSection();
  
  if (!commentSection) return;
  
  const initialHTML = commentSection.innerHTML;
  
  const observer = new MutationObserver(() => {
    const currentHTML = commentSection.innerHTML;
    if (currentHTML !== initialHTML && currentHTML.length > initialHTML.length) {
      showNotification('检测到Comments变化！Content已Unlock');
      setTimeout(() => {
        showContent(container, true);
        saveViewedItem(id);
      }, 1000);
      observer.disconnect();
    }
  });
  
  observer.observe(commentSection, {
    childList: true,
    subtree: true
  });
  
  setTimeout(() => observer.disconnect(), 30000);
}

// commentsListen for
function showNotification(message) {
  // show
  let notification = document.querySelector('.reply-visible-notification');
  
  if (!notification) {
    notification = document.createElement('div');
    notification.className = 'reply-visible-notification';
    document.body.appendChild(notification);
    
    // Check
    const style = document.createElement('style');
    style.textContent = `
      .reply-visible-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
      }
      
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @media (max-width: 480px) {
        .reply-visible-notification {
          top: 10px;
          right: 10px;
          left: 10px;
          max-width: none;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  notification.textContent = message;
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.style.display = 'none';
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 300);
  }, 3000);
}

// Addstyles
function cleanupReplyVisible() {
  // Clean up
  const buttons = document.querySelectorAll('.reply-visible-button');
  buttons.forEach(button => {
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
  });
}

// RemoveListen for ()
const highlightStyle = document.createElement('style');
highlightStyle.textContent = `
  .highlight-comment {
    animation: highlightPulse 2s ease;
  }
  
  @keyframes highlightPulse {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(0, 102, 204, 0);
    }
    50% {
      box-shadow: 0 0 0 10px rgba(0, 102, 204, 0.2);
    }
  }
`;
document.head.appendChild(highlightStyle);

// commentsstyles
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReplyVisible);
} else {
  initReplyVisible();
}

// Initialize
window.initReplyVisible = initReplyVisible;
window.cleanupReplyVisible = cleanupReplyVisible;

