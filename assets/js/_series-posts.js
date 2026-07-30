/* =================================================================== postcarousel =================================================================== */

function initSeriesPostsCarousel() {
  const widget = document.querySelector('.series-posts-widget');
  if (!widget) return;
  
  const enableCarousel = widget.getAttribute('data-carousel') === 'true';
  if (!enableCarousel) return;
  
  const interval = parseInt(widget.getAttribute('data-interval')) || 8000;
  const seriesItems = widget.querySelectorAll('.series-item');
  const indicators = widget.querySelectorAll('.series-indicator');
  const prevBtn = widget.querySelector('.series-prev');
  const nextBtn = widget.querySelector('.series-next');
  
  if (seriesItems.length <= 1) return;
  
  let currentIndex = 0;
  let autoplayTimer = null;
  let isPostDetailPage = false;
  
  // post, currentpost
  function detectCurrentSeries() {
    // Checkpost
    const postArticle = document.querySelector('article.post');
    if (!postArticle) return -1;
    
    // Getcurrentpage URL
    const currentUrl = window.location.pathname;
    
    // , Checkcurrentpost
    for (let i = 0; i < seriesItems.length; i++) {
      const seriesItem = seriesItems[i];
      const postLinks = seriesItem.querySelectorAll('.series-post-item');
      
      for (let link of postLinks) {
        const href = link.getAttribute('href');
        if (href && currentUrl.includes(href)) {
          return i; // Return
        }
      }
    }
    
    return -1; // Source comment translated from the original theme
  }
  
  // current
  const detectedSeriesIndex = detectCurrentSeries();
  if (detectedSeriesIndex !== -1) {
    // currentpagepost, showdisablecarousel
    currentIndex = detectedSeriesIndex;
    isPostDetailPage = true;
  }
  
  // Source comment translated from the original theme
  function showSeries(index) {
    // Source comment translated from the original theme
    if (index < 0) index = seriesItems.length - 1;
    if (index >= seriesItems.length) index = 0;
    
    // Removeactive
    seriesItems.forEach(item => item.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Addactivecurrent
    seriesItems[index].classList.add('active');
    if (indicators[index]) {
      indicators[index].classList.add('active');
    }
    
    currentIndex = index;
  }
  
  // Source comment translated from the original theme
  function nextSeries() {
    showSeries(currentIndex + 1);
  }
  
  // Source comment translated from the original theme
  function prevSeries() {
    showSeries(currentIndex - 1);
  }
  
  // Source comment translated from the original theme
  function startAutoplay() {
    // post,
    if (isPostDetailPage) return;
    
    stopAutoplay();
    autoplayTimer = setInterval(nextSeries, interval);
  }
  
  // Source comment translated from the original theme
  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }
  
  // Click event (postenable)
  if (!isPostDetailPage) {
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        showSeries(index);
        stopAutoplay();
        startAutoplay(); // Source comment translated from the original theme
      });
    });
  }
  
  // button (postenable)
  if (prevBtn && !isPostDetailPage) {
    prevBtn.addEventListener('click', () => {
      prevSeries();
      stopAutoplay();
      startAutoplay(); // Source comment translated from the original theme
    });
  }
  
  // button (postenable)
  if (nextBtn && !isPostDetailPage) {
    nextBtn.addEventListener('click', () => {
      nextSeries();
      stopAutoplay();
      startAutoplay(); // Source comment translated from the original theme
    });
  }
  
  // hover (post)
  if (!isPostDetailPage) {
    widget.addEventListener('mouseenter', stopAutoplay);
    widget.addEventListener('mouseleave', startAutoplay);
  }
  
  // Initializeshowcurrent
  showSeries(currentIndex);
  
  // (post)
  if (!isPostDetailPage) {
    startAutoplay();
  }
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSeriesPostsCarousel);
} else {
  initSeriesPostsCarousel();
}

// PJAX
if (typeof window.initSeriesPostsCarousel === 'undefined') {
  window.initSeriesPostsCarousel = initSeriesPostsCarousel;
}

