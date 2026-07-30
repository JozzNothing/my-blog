// ===== timeline =====

(function() {
  'use strict';

  // Initializetimeline
  function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (timelineItems.length === 0) return;

    // timeline
    if ('IntersectionObserver' in window) {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('timeline-item-visible');
            // animation
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      timelineItems.forEach(item => {
        // Removedefaultanimation,
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        observer.observe(item);
      });

      // Addanimation
      const style = document.createElement('style');
      style.textContent = `
        .timeline-item-visible {
          animation: fadeInUp 0.6s ease forwards !important;
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `;
      document.head.appendChild(style);
    }

    // timelineAdddata ()
    timelineItems.forEach((item, index) => {
      item.setAttribute('data-timeline-index', index + 1);
    });
  }

  // Clean uptimeline
  function cleanupTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
      item.style.opacity = '';
      item.style.transform = '';
      item.classList.remove('timeline-item-visible');
    });
  }

  // Get alltimeline
  function getAllTimelineItems() {
    return document.querySelectorAll('.timeline-item');
  }

  // timeline
  function filterTimelineByType(type) {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach(item => {
      if (type === 'all' || item.classList.contains(`timeline-item-${type}`)) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  }

  // Source comment translated from the original theme
  function resetTimelineFilter() {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach(item => {
      item.style.display = '';
    });
  }

  // Expose globally for PJAX and external calls
  window.initTimeline = initTimeline;
  window.cleanupTimeline = cleanupTimeline;
  window.getAllTimelineItems = getAllTimelineItems;
  window.filterTimelineByType = filterTimelineByType;
  window.resetTimelineFilter = resetTimelineFilter;

  // pageloadInitialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimeline);
  } else {
    initTimeline();
  }
})();

