/* * * floatingmusic playerInitialize * PJAXshow * , , */

(function() {
  'use strict';

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  function initMusicFloatPlayer() {
    // Check whether this is enabledfloating
    if (!window.musicFloatPlayerConfig || !window.musicFloatPlayerConfig.enabled) {
      return;
    }

    const floatPlayer = document.getElementById('music-player-float');
    if (!floatPlayer) {
      return;
    }

    // floating body , page
    if (floatPlayer.parentNode !== document.body) {
      document.body.appendChild(floatPlayer);
    }
    floatPlayer.classList.remove('music-player-inline-mode2');
    // “”statehide
    floatPlayer.classList.remove('closed');
    localStorage.removeItem('musicFloatPlayerClosed');

    // Initialize,
    if (floatPlayer.dataset.initialized === 'true') {
      return;
    }

    // Initialize
    floatPlayer.dataset.initialized = 'true';

    // MetingJSAPlayerload
    const checkAndInit = () => {
      if (typeof APlayer !== 'undefined' && typeof MetingJSElement !== 'undefined') {
        // MetingJSInitialize, container
        floatPlayer.style.display = 'block';
        initInteractions(floatPlayer);
      } else {
        // load,
        setTimeout(checkAndInit, 100);
      }
    };

    // Initialize, DOMload
    setTimeout(checkAndInit, 200);

    // MetingJS, show
    if (typeof APlayer !== 'undefined') {
      floatPlayer.style.display = 'block';
      initInteractions(floatPlayer);
    }
  }

  function initInteractions(floatPlayer) {
    // Restorestate (localStorage)
    restorePlayerState(floatPlayer);

    // Source comment translated from the original theme
    const dragHandle = floatPlayer.querySelector('.music-player-float-drag-handle');
    if (dragHandle) {
      initDrag(floatPlayer, dragHandle);
    }

    // button
    const minimizeBtn = floatPlayer.querySelector('.minimize-btn');
    if (minimizeBtn) {
      minimizeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMinimize(floatPlayer);
      });
    }

    // button
    const closeBtn = floatPlayer.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        closePlayer(floatPlayer);
      });
    }
  }

  function initDrag(floatPlayer, dragHandle) {
    dragHandle.addEventListener('mousedown', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      isDragging = true;
      floatPlayer.classList.add('dragging');
      
      // Getposition (getBoundingClientRectGetposition)
      const rect = floatPlayer.getBoundingClientRect();
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      initialLeft = rect.left;
      initialTop = rect.top;
      
      // AddListen for
      document.addEventListener('mousemove', handleDrag);
      document.addEventListener('mouseup', handleDragEnd);
    });
  }

  function handleDrag(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    
    const floatPlayer = document.getElementById('music-player-float');
    if (!floatPlayer) return;
    
    // Calculateposition (position)
    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;
    
    const newLeft = initialLeft + deltaX;
    const newTop = initialTop + deltaY;
    
    // (position)
    const maxLeft = window.innerWidth - floatPlayer.offsetWidth;
    const maxTop = window.innerHeight - floatPlayer.offsetHeight;
    
    const clampedLeft = Math.max(0, Math.min(newLeft, maxLeft));
    const clampedTop = Math.max(0, Math.min(newTop, maxTop));
    
    // position (topleft, )
    floatPlayer.style.left = clampedLeft + 'px';
    floatPlayer.style.top = clampedTop + 'px';
    floatPlayer.style.bottom = 'auto';
    floatPlayer.style.right = 'auto';
  }

  function handleDragEnd(e) {
    if (!isDragging) return;
    
    isDragging = false;
    const floatPlayer = document.getElementById('music-player-float');
    if (floatPlayer) {
      floatPlayer.classList.remove('dragging');
      
      // SavepositionlocalStorage
      savePlayerPosition(floatPlayer);
    }
    
    // RemoveListen for
    document.removeEventListener('mousemove', handleDrag);
    document.removeEventListener('mouseup', handleDragEnd);
  }

  function toggleMinimize(floatPlayer) {
    const isMinimized = floatPlayer.classList.contains('minimized');
    
    if (isMinimized) {
      floatPlayer.classList.remove('minimized');
      localStorage.setItem('musicFloatPlayerMinimized', 'false');
    } else {
      floatPlayer.classList.add('minimized');
      localStorage.setItem('musicFloatPlayerMinimized', 'true');
    }
  }

  function closePlayer(floatPlayer) {
    // Source comment translated from the original theme
    stopAllMusic(floatPlayer);
    
    // hide
    floatPlayer.classList.add('closed');
    localStorage.setItem('musicFloatPlayerClosed', 'true');
  }

  function stopAllMusic(floatPlayer) {
    // 1: APlayer.instances
    if (typeof APlayer !== 'undefined' && APlayer.instances) {
      APlayer.instances.forEach(function(instance) {
        // CheckfloatPlayercontainer
        if (floatPlayer.contains(instance.container)) {
          instance.pause();
        }
      });
    }

    // 2: audio (local)
    const audioElements = floatPlayer.querySelectorAll('audio');
    audioElements.forEach(function(audio) {
      audio.pause();
      audio.currentTime = 0;
    });

    // 3: meting-js
    const metingElements = floatPlayer.querySelectorAll('meting-js');
    metingElements.forEach(function(element) {
      // MetingJSCreateelement.aplayerelement._aplayer
      if (element.aplayer) {
        element.aplayer.pause();
      } else if (element._aplayer) {
        element._aplayer.pause();
      }
      
      // .aplayer
      const aplayerEl = element.querySelector('.aplayer');
      if (aplayerEl && aplayerEl.aplayerInstance) {
        aplayerEl.aplayerInstance.pause();
      }
    });

    // 4: .aplayer
    const aplayerElements = floatPlayer.querySelectorAll('.aplayer');
    aplayerElements.forEach(function(element) {
      // GetAPlayer
      if (element.aplayerInstance) {
        element.aplayerInstance.pause();
      }
      // instances
      if (typeof APlayer !== 'undefined' && APlayer.instances) {
        APlayer.instances.forEach(function(instance) {
          if (instance.container === element) {
            instance.pause();
          }
        });
      }
    });
  }

  function savePlayerPosition(floatPlayer) {
    const rect = floatPlayer.getBoundingClientRect();
    const position = {
      left: rect.left,
      top: rect.top
    };
    localStorage.setItem('musicFloatPlayerPosition', JSON.stringify(position));
  }

  function restorePlayerState(floatPlayer) {
    // Restoreposition
    const savedPosition = localStorage.getItem('musicFloatPlayerPosition');
    if (savedPosition) {
      try {
        const position = JSON.parse(savedPosition);
        floatPlayer.style.left = position.left + 'px';
        floatPlayer.style.top = position.top + 'px';
        floatPlayer.style.bottom = 'auto';
        floatPlayer.style.right = 'auto';
      } catch (e) {
        console.warn('Failed to restore music player position:', e);
      }
    }

    // Restorestate
    const isMinimized = localStorage.getItem('musicFloatPlayerMinimized') === 'true';
    if (isMinimized) {
      floatPlayer.classList.add('minimized');
    }

    // Restorestate ()
    // const isClosed = localStorage.getItem('musicFloatPlayerClosed') === 'true';
    // if (isClosed) {
    //   floatPlayer.classList.add('closed');
    // }
  }

  // const isClosed = localStorage.getItem('musicFloatPlayerClosed') === 'true';
  document.addEventListener('DOMContentLoaded', function() {
    initMusicFloatPlayer();
  });

  // if (isClosed) {
  document.addEventListener('pjax:complete', function() {
    // floatPlayer.classList.add('closed');
    setTimeout(initMusicFloatPlayer, 300);
  });

  // }
  if (typeof window !== 'undefined') {
    window.addEventListener('load', function() {
      setTimeout(initMusicFloatPlayer, 500);
    });
  }

  // Initialize after the page finishes loading
  window.initMusicFloatPlayer = initMusicFloatPlayer;
})();

