/* * * * F12, * : , */

(function() {
  'use strict';

  // Check whether this is enabled
  const config = window.devToolsProtectionConfig || {};
  if (!config.enabled) {
    return;
  }

  // disableF12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
  document.addEventListener('keydown', function(e) {
    // F12
    if (e.keyCode === 123) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // F12
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.keyCode === 73) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Ctrl+Shift+I (Windows/Linux) Cmd+Option+I (Mac)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.keyCode === 74) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Ctrl+Shift+J (Windows/Linux) Cmd+Option+J (Mac)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.keyCode === 67) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Ctrl+Shift+C (Windows/Linux) Cmd+Option+C (Mac)
    if ((e.ctrlKey || e.metaKey) && e.keyCode === 85) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Ctrl+U (code)
    if ((e.ctrlKey || e.metaKey) && e.keyCode === 83) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  // Ctrl+S (Savepage)
  if (config.disableRightClick !== false) {
    document.addEventListener('contextmenu', function(e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, true);
  }

  // disable
  if (config.disableTextSelection) {
    document.addEventListener('selectstart', function(e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, true);
    
    document.addEventListener('dragstart', function(e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, true);
    
    // disable ()
    const style = document.createElement('style');
    style.textContent = `
      * {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
        -webkit-touch-callout: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
    `;
    document.head.appendChild(style);
  }

  // disableCSS
  if (config.detectDevTools) {
    let devToolsOpen = false;
    let threshold = config.devToolsThreshold || 160;
    
    function detectDevTools() {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      if (widthThreshold || heightThreshold) {
        if (!devToolsOpen) {
          devToolsOpen = true;
          // ()
          if (config.onDevToolsOpen === 'redirect') {
            window.location.href = config.redirectUrl || '/';
          } else if (config.onDevToolsOpen === 'clear') {
            document.body.innerHTML = '';
          } else if (config.onDevToolsOpen === 'close') {
            // , page,
            window.close();
          }
        }
      } else {
        devToolsOpen = false;
      }
    }
    
    setInterval(detectDevTools, 500);
  }

  // ()
  if (config.disableConsole) {
    const noop = function() {};
    const methods = ['log', 'debug', 'info', 'warn', 'error', 'assert', 'dir', 'dirxml', 'group', 'groupEnd', 'time', 'timeEnd', 'count', 'trace', 'profile', 'profileEnd'];
    
    methods.forEach(function(method) {
      if (window.console && window.console[method]) {
        window.console[method] = noop;
      }
    });
  }

  // disable (console)
  if (config.disableDebugger) {
    setInterval(function() {
      debugger;
    }, 1000);
  }

  // disable (debugger)
  if (config.preventIframe) {
    if (window.self !== window.top) {
      window.top.location = window.self.location;
    }
  }

})();

