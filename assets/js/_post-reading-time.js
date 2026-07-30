/* * * post * Calculate */

(function() {
  'use strict';

  // Initialize
  function initReadingTime() {
    const readingTimeElement = document.querySelector('.post-reading-time .reading-time-number');
    if (!readingTimeElement) {
      return; // post, Return
    }

    const wordCountElement = document.querySelector('.post-reading-time');
    if (!wordCountElement) {
      return;
    }

    // data Get
    const wordCount = parseInt(wordCountElement.dataset.wordCount || '0', 10);
    
    if (wordCount <= 0) {
      // , Get
      const wordCountText = document.querySelector('.post-word-count');
      if (wordCountText) {
        const text = wordCountText.textContent || '';
        const match = text.match(/(\d+)/);
        if (match) {
          const extractedWordCount = parseInt(match[1], 10);
          if (extractedWordCount > 0) {
            calculateReadingTime(readingTimeElement, extractedWordCount);
            return;
          }
        }
      }
      
      // Get, showdefault
      readingTimeElement.textContent = '1';
      return;
    }

    // Calculateshow
    calculateReadingTime(readingTimeElement, wordCount);
  }

  // Calculate
  function calculateReadingTime(element, wordCount) {
    if (!element || wordCount <= 0) return;

    // Set (/)
    // : 300-500 /, 400 /
    // : 200-250 /, 200 /
    // content: 300 /
    
    // ,
    const readingSpeed = 300; // /
    
    // Calculate ()
    let readingTime = Math.ceil(wordCount / readingSpeed);
    
    // 1
    if (readingTime < 1) {
      readingTime = 1;
    }
    
    // Updateshow
    element.textContent = readingTime.toString();
  }

  // Initialize after the page finishes loading
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReadingTime);
  } else {
    initReadingTime();
  }

  // PJAX Reinitialize
  document.addEventListener('pjax:complete', initReadingTime);
  
  // Source comment translated from the original theme
  window.initReadingTime = initReadingTime;
})();
