// ===== content =====

(function() {
  'use strict';

  // Initialize
  function initCollapse() {
    const collapseHeaders = document.querySelectorAll('.collapse-header');
    
    collapseHeaders.forEach(header => {
      // RemoveListen for ()
      const newHeader = header.cloneNode(true);
      header.parentNode.replaceChild(newHeader, header);
      
      // AddClick event
      newHeader.addEventListener('click', function() {
        toggleCollapse(this);
      });
      
      // Add (EnterSpace)
      newHeader.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCollapse(this);
        }
      });
    });
  }

  // state
  function toggleCollapse(header) {
    const container = header.closest('.collapse-container');
    const content = container.querySelector('.collapse-content');
    const isActive = header.classList.contains('active');
    
    if (isActive) {
      // Collapse
      header.classList.remove('active');
      content.classList.remove('show');
      header.setAttribute('aria-expanded', 'false');
      content.setAttribute('aria-hidden', 'true');
    } else {
      // Source comment translated from the original theme
      header.classList.add('active');
      content.classList.add('show');
      header.setAttribute('aria-expanded', 'true');
      content.setAttribute('aria-hidden', 'false');
    }
  }

  // Source comment translated from the original theme
  function expandAllCollapses() {
    const headers = document.querySelectorAll('.collapse-header');
    headers.forEach(header => {
      if (!header.classList.contains('active')) {
        toggleCollapse(header);
      }
    });
  }

  // Source comment translated from the original theme
  function collapseAllCollapses() {
    const headers = document.querySelectorAll('.collapse-header');
    headers.forEach(header => {
      if (header.classList.contains('active')) {
        toggleCollapse(header);
      }
    });
  }

  // Source comment translated from the original theme
  function expandCollapseById(id) {
    const content = document.getElementById(id);
    if (content) {
      const header = content.previousElementSibling;
      if (header && header.classList.contains('collapse-header')) {
        if (!header.classList.contains('active')) {
          toggleCollapse(header);
        }
      }
    }
  }

  // ID
  function cleanupCollapse() {
    // Clean up
    // Clean upListen for
  }

  // AddClean up
  window.initCollapse = initCollapse;
  window.cleanupCollapse = cleanupCollapse;
  window.expandAllCollapses = expandAllCollapses;
  window.collapseAllCollapses = collapseAllCollapses;
  window.expandCollapseById = expandCollapseById;

  // Expose globally for PJAX and external calls
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCollapse);
  } else {
    initCollapse();
  }
})();

