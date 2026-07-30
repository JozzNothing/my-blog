/* * * datapage - Umami dataGetshow + data */

// pageload (Calculate)
let pageLoadStartTime = null;
if (performance && performance.timing) {
  pageLoadStartTime = performance.timing.navigationStart;
} else if (performance && performance.now) {
  pageLoadStartTime = Date.now() - performance.now();
} else {
  pageLoadStartTime = Date.now();
}

// Initialize
window.initDataPage = function() {
  // Checkdatapage
  const dataPage = document.querySelector('.data-page');
  if (!dataPage) {
    return; // datapage, Return
  }

  // ===== UmamidataGet =====
  const analyticsGrid = document.getElementById('umami-analytics');
  if (analyticsGrid) {
    const apiUrl = analyticsGrid.dataset.apiUrl;
    if (apiUrl) {
      fetchUmamiAnalytics(apiUrl);
    }
  }

  // ===== data =====
  initOtherStats();
};

// GetUmamidata
async function fetchUmamiAnalytics(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    updateAnalyticsUI(data);
  } catch (error) {
    console.error('获取统计数据Failed:', error);
    
    let errorMsg = '请稍后重试';
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      errorMsg = 'API服务器需要配置CORS跨域访问权限';
    } else if (error.message.includes('HTTP')) {
      errorMsg = error.message;
    }
    
    showError(errorMsg);
  }
}

// UpdateUmamiUIshowdata
function updateAnalyticsUI(data) {
  const statElements = {
    'today_uv': document.querySelector('[data-stat="today_uv"] .loading-skeleton'),
    'today_pv': document.querySelector('[data-stat="today_pv"] .loading-skeleton'),
    'yesterday_uv': document.querySelector('[data-stat="yesterday_uv"] .loading-skeleton'),
    'yesterday_pv': document.querySelector('[data-stat="yesterday_pv"] .loading-skeleton'),
    'last_month_pv': document.querySelector('[data-stat="last_month_pv"] .loading-skeleton'),
    'last_year_pv': document.querySelector('[data-stat="last_year_pv"] .loading-skeleton')
  };
  
  // Updatedata, animation
  Object.keys(statElements).forEach((key, index) => {
    const element = statElements[key];
    if (element && data[key] !== undefined) {
      setTimeout(() => {
        element.classList.remove('loading-skeleton');
        animateNumber(element, 0, data[key], 1000);
      }, index * 100); // animation
    }
  });

}

// Initializedata
function initOtherStats() {
  // (HugoCalculatedataGet)
  const totalWordsEl = document.querySelector('#stat-total-words .stat-value');
  if (totalWordsEl) {
    const wordsAttr = totalWordsEl.dataset.words;
    if (wordsAttr) {
      const words = parseInt(wordsAttr, 10);
      // Removeloading-skeleton ()
      totalWordsEl.classList.remove('loading-skeleton');
      totalWordsEl.textContent = formatWords(words);
    } else {
      // data, APIGet ()
      calculateTotalWords().then(words => {
        totalWordsEl.classList.remove('loading-skeleton');
        totalWordsEl.textContent = formatWords(words);
      }).catch(() => {
        totalWordsEl.classList.remove('loading-skeleton');
        totalWordsEl.textContent = '--';
      });
    }
  }

  // Response Time
  const responseTimeEl = document.querySelector('#stat-response-time .stat-value');
  if (responseTimeEl) {
    const responseTime = getResponseTime();
    responseTimeEl.classList.remove('loading-skeleton');
    responseTimeEl.textContent = responseTime;
  }

  // Source comment translated from the original theme
  const lastUpdateEl = document.querySelector('#stat-last-update .stat-value');
  if (lastUpdateEl) {
    getLastUpdateTime().then(time => {
      lastUpdateEl.classList.remove('loading-skeleton');
      lastUpdateEl.textContent = time;
    }).catch(() => {
      lastUpdateEl.classList.remove('loading-skeleton');
      lastUpdateEl.textContent = '--';
    });
  }

  // Update
  const commentCountEl = document.querySelector('#stat-comment-count .stat-value');
  if (commentCountEl) {
    getCommentCount().then(count => {
      commentCountEl.classList.remove('loading-skeleton');
      animateNumber(commentCountEl, 0, count, 1000);
    }).catch(() => {
      commentCountEl.classList.remove('loading-skeleton');
      commentCountEl.textContent = '--';
    });
  }
}

// comments
async function calculateTotalWords() {
  try {
    const response = await fetch('/index.json');
    if (!response.ok) {
      throw new Error('无法获取文章数据');
    }
    
    const data = await response.json();
    let totalChars = 0;
    
    // Calculate (, index.json)
    const posts = Array.isArray(data) ? data : (data.posts || []);
    
    if (Array.isArray(posts)) {
      // index.json
      posts.forEach(post => {
        if (post.description) {
          const text = post.description
            .replace(/<[^>]+>/g, '')
            .replace(/\n+/g, ' ')
            .trim();
          // description (, )
          const chars = text.length * 50;
          totalChars += chars;
        }
      });
    }
    
    return totalChars;
  } catch (error) {
    console.error('计算Total WordsFailed:', error);
    throw error;
  }
}

// (postcontentGet)
function formatWords(chars) {
  if (chars >= 10000) {
    return (chars / 10000).toFixed(2) + ' 万';
  } else if (chars >= 1000) {
    return (chars / 1000).toFixed(2) + ' 千';
  }
  return chars.toString();
}

// show
function getOnlineUsers() {
  const now = Date.now();
  const timeout = 30 * 1000; // Getonline (localStorage)
  const storageKey = 'online_users';
  const userKey = 'user_id_' + now;
  
  try {
    // 30
    let onlineUsers = JSON.parse(localStorage.getItem(storageKey) || '{}');
    
    // Get allonline
    Object.keys(onlineUsers).forEach(key => {
      if (now - onlineUsers[key] > timeout) {
        delete onlineUsers[key];
      }
    });
    
    // Clean up
    onlineUsers[userKey] = now;
    
    // Addcurrent
    localStorage.setItem(storageKey, JSON.stringify(onlineUsers));
    
    // Save
    const count = Math.max(1, Object.keys(onlineUsers).length);
    return count;
  } catch (error) {
    console.error('获取在线人数Failed:', error);
    return 1; // Returnonline (1)
  }
}

// defaultReturn1
function getResponseTime() {
  if (performance && performance.timing) {
    const timing = performance.timing;
    // Get
    if (timing.loadEventEnd > 0) {
      const loadTime = timing.loadEventEnd - timing.navigationStart;
      if (loadTime < 1000) {
        return loadTime.toFixed(0) + ' ms';
      } else {
        return (loadTime / 1000).toFixed(2) + ' s';
      }
    } else {
      // pageload
      const currentTime = Date.now() - pageLoadStartTime;
      if (currentTime < 1000) {
        return currentTime.toFixed(0) + ' ms';
      } else {
        return (currentTime / 1000).toFixed(2) + ' s';
      }
    }
  } else if (performance && performance.now) {
    // pageload, Calculatecurrent
    const loadTime = performance.now();
    if (loadTime < 1000) {
      return loadTime.toFixed(0) + ' ms';
    } else {
      return (loadTime / 1000).toFixed(2) + ' s';
    }
  }
  return '--';
}

// performance.now()
async function getLastUpdateTime() {
  try {
    const response = await fetch('/index.json');
    if (!response.ok) {
      throw new Error('无法获取文章数据');
    }
    
    const data = await response.json();
    let lastUpdate = null;
    
    // GetUpdate
    const posts = Array.isArray(data) ? data : (data.posts || []);
    
    if (Array.isArray(posts)) {
      posts.forEach(post => {
        // index.json
        if (post.lastmod) {
          const postDate = new Date(post.lastmod);
          if (!lastUpdate || postDate > lastUpdate) {
            lastUpdate = postDate;
          }
        } else if (post.date) {
          // Checklastmod
          const postDate = new Date(post.date);
          if (!lastUpdate || postDate > lastUpdate) {
            lastUpdate = postDate;
          }
        }
      });
    }
    
    if (lastUpdate) {
      const now = new Date();
      const diff = now - lastUpdate;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      
      if (days === 0) {
        return '今天';
      } else if (days === 1) {
        return '昨天';
      } else if (days < 7) {
        return days + '  days ago';
      } else if (days < 30) {
        return Math.floor(days / 7) + ' 周前';
      } else if (days < 365) {
        return Math.floor(days / 30) + ' -前';
      } else {
        return Math.floor(days / 365) + ' -前';
      }
    }
    
    return '--';
  } catch (error) {
    console.error('获取Last Updated时间Failed:', error);
    throw error;
  }
}

// date
async function getCommentCount() {
  try {
    // Getcomments (Artalk API)
    const artalkConfig = window.artalkConfig || {};
    if (!artalkConfig.server) {
      throw new Error('未配置Artalk服务器');
    }
    
    // ChecksettingsArtalk
    // Artalk v2 API: /api/v2/stats/latest_comments
    // ArtalkAPI (_recent-comments.js)
    // Artalk v2 API: /api/v2/stats/latest_comments
    const apiUrl = `${artalkConfig.server}/api/v2/stats/latest_comments?site_name=${encodeURIComponent(artalkConfig.site || 'default')}&limit=1000`;
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    
    // Get, Get allcommentsAPI
    if (data.data && Array.isArray(data.data)) {
      // : Getcomments
      // Artalk APIReturn: { data: [...] }
      // Returncommentslimit, Getall
      return data.data.length;
    }
    
    // APIGet
    // ReturnGetcomments (limit, )
    return 0;
  } catch (error) {
    console.error('获取Comments数目Failed:', error);
    // API
    return 0;
  }
}

// ArtalkAPI,
function animateNumber(element, start, end, duration) {
  const startTime = performance.now();
  const difference = end - start;
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // API, Return0
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + difference * easeOut);
    
    element.textContent = formatNumber(current);
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatNumber(end);
    }
  }
  
  requestAnimationFrame(update);
}

// animation
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Source comment translated from the original theme
function showError(message) {
  const errorEl = document.getElementById('analytics-error');
  const analyticsGrid = document.getElementById('umami-analytics');
  const errorDetail = errorEl?.querySelector('.error-detail');
  
  if (errorEl && analyticsGrid) {
    analyticsGrid.style.display = 'none';
    errorEl.style.display = 'block';
    
    if (errorDetail && message) {
      errorDetail.textContent = message;
    }
  }
}

// (Add)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.initDataPage);
} else {
  window.initDataPage();
}

// showerror
document.addEventListener('pjax:complete', function() {
  setTimeout(window.initDataPage, 100);
});

