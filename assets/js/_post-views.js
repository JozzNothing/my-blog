/* * * post * Umami API localStorage * API localStorage * data */

(function() {
  'use strict';

  // Initialize
  function initPostViews() {
    const viewCountElement = document.querySelector('.post-view-count .view-count-number');
    if (!viewCountElement) {
      return; // post, Return
    }

    const pageUrl = document.querySelector('.post-view-count')?.dataset.pageUrl;
    if (!pageUrl) {
      return;
    }

    // Check whether this is enabled Umami API
    const useUmami = window.siteConfig?.umamiUseForPostViews && window.siteConfig?.umamiApiUrl;
    
    if (useUmami) {
      // Umami API
      fetchUmamiViews(pageUrl, viewCountElement);
    } else {
      // localStorage
      useLocalStorageViews(pageUrl, viewCountElement);
    }
  }

  // localStorage
  function useLocalStorageViews(pageUrl, element) {
    const storageKey = `post_view_${pageUrl}`;
    let viewCount = parseInt(localStorage.getItem(storageKey) || '0', 10);

    // Check ()
    const sessionKey = `post_view_session_${pageUrl}`;
    const hasViewedThisSession = sessionStorage.getItem(sessionKey);

    if (!hasViewedThisSession) {
      // Source comment translated from the original theme
      viewCount += 1;
      localStorage.setItem(storageKey, viewCount.toString());
      sessionStorage.setItem(sessionKey, 'true');
    }

    // Updateshow
    updateViewCount(element, viewCount);
  }

  // Umami API Get
  async function fetchUmamiViews(pageUrl, element) {
    const storageKey = `post_view_${pageUrl}`;
    const sessionKey = `post_view_session_${pageUrl}`;
    
    // show localStorage data ()
    const cachedCount = parseInt(localStorage.getItem(storageKey) || '0', 10);
    if (cachedCount > 0) {
      updateViewCount(element, cachedCount);
    }

    try {
      const apiUrl = window.siteConfig.umamiApiUrl;
      if (!apiUrl) {
        throw new Error('API URL is not configured');
      }

      // pageURL
      const fullUrl = window.location.origin + pageUrl;
      
      // API URL
      // Umami API
      // API
      const baseApiUrl = apiUrl.replace(/\/$/, '');
      let apiEndpoint = `${baseApiUrl}/pageviews?url=${encodeURIComponent(fullUrl)}`;
      
      // failed,
      // : ${baseApiUrl}?url=${encodeURIComponent(fullUrl)}
      // : ${baseApiUrl}/posts/${encodeURIComponent(pageUrl)}/views
      
      const response = await fetch(apiEndpoint);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // API Returndata
      // : { views: 123 } { pageviews: 123 } Return
      let apiViews = 0;
      if (typeof data === 'number') {
        apiViews = data;
      } else if (data && typeof data.views === 'number') {
        apiViews = data.views;
      } else if (data && typeof data.pageviews === 'number') {
        apiViews = data.pageviews;
      } else if (data && typeof data.count === 'number') {
        apiViews = data.count;
      } else if (Array.isArray(data) && data.length > 0) {
        // Return, views count
        const firstItem = data[0];
        apiViews = firstItem.views || firstItem.count || firstItem.pageviews || 0;
      }

      if (apiViews > 0) {
        // API succeeded: API data localStorage
        updateViewCount(element, apiViews);
        localStorage.setItem(storageKey, apiViews.toString());
        
        // (Umami , )
        sessionStorage.setItem(sessionKey, 'true');
      } else {
        // API Returndata, localStorage
        useLocalStorageViews(pageUrl, element);
      }
    } catch (error) {
      // API failed: localStorage
      useLocalStorageViews(pageUrl, element);
    }
  }

  // Updateshow
  function updateViewCount(element, count) {
    if (!element) return;
    
    // (Add)
    const formattedCount = formatNumber(count);
    
    // Getcurrentshow
    const currentText = element.textContent.replace(/[^\d]/g, '');
    const currentCount = currentText ? parseInt(currentText, 10) : 0;
    
    // , animationUpdate; Update
    if (currentCount !== count) {
      animateNumber(element, currentCount || 0, count, 500);
    } else {
      element.textContent = formattedCount;
    }
  }

  // animation
  function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Source comment translated from the original theme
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

  // (Add)
  function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Initialize after the page finishes loading
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPostViews);
  } else {
    initPostViews();
  }

  // PJAX Reinitialize
  document.addEventListener('pjax:complete', initPostViews);
  
  // Source comment translated from the original theme
  window.initPostViews = initPostViews;
})();