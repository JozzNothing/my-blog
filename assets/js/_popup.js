/* * * popup * : modal (), toast (), banner () */

(function() {
  'use strict';

  // : SetCookie
  function setCookie(name, value, days) {
    if (days === 0) {
      // Cookie
      document.cookie = `${name}=${value}; path=/`;
    } else {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      const expires = `expires=${date.toUTCString()}`;
      document.cookie = `${name}=${value}; ${expires}; path=/`;
    }
  }

  // : GetCookie
  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  // Initializepopup
  function initPopup(popupElement) {
    if (!popupElement) return;

    const popupId = popupElement.getAttribute('data-popup-id');
    const mode = popupElement.getAttribute('data-mode') || 'modal';
    const position = popupElement.getAttribute('data-position') || 'center';
    const showCloseButton = popupElement.getAttribute('data-show-close') === 'true';
    const showOverlay = popupElement.getAttribute('data-show-overlay') === 'true';
    const closeOnOverlayClick = popupElement.getAttribute('data-close-on-overlay') === 'true';
    const closeOnEscape = popupElement.getAttribute('data-close-on-escape') === 'true';
    const autoCloseAttr = popupElement.getAttribute('data-auto-close');
    const delay = parseInt(popupElement.getAttribute('data-delay') || '0', 10);
    const cookieName = popupElement.getAttribute('data-cookie-name');
    const cookieExpire = parseInt(popupElement.getAttribute('data-cookie-expire') || '0', 10);
    const showOnce = popupElement.getAttribute('data-show-once') === 'true';

    // Check (Cookie)
    // showOnce true cookieName, Check Cookie
    if (showOnce && cookieName && cookieName.trim() !== '') {
      if (getCookie(cookieName) === 'true') {
        return; // , show
      }
    }

    // popup
    function closePopup() {
      popupElement.classList.remove('popup-show');
      popupElement.classList.add('popup-hide');
      
      setTimeout(() => {
        popupElement.style.display = 'none';
        popupElement.classList.remove('popup-hide');
      }, 300);

      // SetCookie
      // showOnce true cookieName, Set Cookie
      if (showOnce && cookieName && cookieName.trim() !== '') {
        setCookie(cookieName, 'true', cookieExpire);
      }
    }

    // showpopup
    function showPopup() {
      popupElement.style.display = 'block';
      // animation
      popupElement.offsetHeight;
      popupElement.classList.add('popup-show');
    }

    // show
    if (delay > 0) {
      setTimeout(showPopup, delay);
    } else {
      showPopup();
    }

    // Source comment translated from the original theme
    // autoClose: false ,
    if (autoCloseAttr && autoCloseAttr !== 'false') {
      const autoCloseTime = parseInt(autoCloseAttr, 10);
      if (!isNaN(autoCloseTime) && autoCloseTime > 0) {
        setTimeout(closePopup, autoCloseTime);
      }
    }

    // button
    const closeButton = popupElement.querySelector('.popup-close');
    if (closeButton) {
      closeButton.addEventListener('click', closePopup);
    }

    // Source comment translated from the original theme
    if (closeOnOverlayClick && showOverlay) {
      const overlay = popupElement.querySelector('.popup-overlay');
      if (overlay) {
        overlay.addEventListener('click', closePopup);
      }
    }

    // ESC
    if (closeOnEscape) {
      const escapeHandler = function(e) {
        if (e.key === 'Escape' && popupElement.classList.contains('popup-show')) {
          closePopup();
          document.removeEventListener('keydown', escapeHandler);
        }
      };
      document.addEventListener('keydown', escapeHandler);
    }
  }

  // Initializepopup
  function initAllPopups() {
    const popups = document.querySelectorAll('.popup-container');
    popups.forEach(popup => {
      initPopup(popup);
    });
  }

  // DOMload
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllPopups);
  } else {
    initAllPopups();
  }

  // PJAX: pageReinitialize
  document.addEventListener('pjax:complete', function() {
    setTimeout(initAllPopups, 100);
  });

})();

