/* * * randomimagecomponent * settingsAPIlistrandomAPIloadimage */

(function() {
  'use strict';

  function initRandomImage() {
    // Check whether this is enabled
    const config = window.randomImageConfig || {};
    if (!config.enabled) {
      return;
    }

    const randomImageCard = document.querySelector('.random-image-card');
    if (!randomImageCard) {
      return;
    }

    // CheckAPIsettings
    let apis = config.apis;
    
    // apis (JSON),
    if (typeof apis === 'string') {
      try {
        const parsed = JSON.parse(apis);
        apis = parsed; // Source comment translated from the original theme
      } catch (e) {
        // failed, URL
        apis = apis.trim() !== '' ? [apis.trim()] : [];
      }
    }
    
    // APIsettings
    let apiList = [];
    if (apis) {
      if (Array.isArray(apis)) {
        apiList = apis.filter(api => {
          // APIURL
          if (typeof api !== 'string' || api.trim() === '') {
            return false;
          }
          // APIJSON (),
          if (api.trim().startsWith('[') || api.trim().startsWith('"')) {
            try {
              const parsedApi = JSON.parse(api);
              if (Array.isArray(parsedApi)) {
                // , Add
                parsedApi.forEach(url => {
                  if (typeof url === 'string' && url.trim() !== '') {
                    apiList.push(url.trim());
                  }
                });
                return false; // Add
              }
            } catch (e) {
              // failed,
            }
          }
          return true;
        }).map(api => api.trim());
      } else if (typeof apis === 'string' && apis.trim() !== '') {
        apiList = [apis.trim()];
      }
    }
    
    if (apiList.length === 0) {
      showError('未配置API');
      return;
    }

    const container = document.getElementById('random-image-container');
    const imageEl = document.getElementById('random-image');
    const loadingEl = container ? container.querySelector('.random-image-loading') : null;
    const errorEl = document.getElementById('random-image-error');
    const refreshBtn = document.getElementById('random-image-refresh');

    // error
    function showError(message) {
      if (loadingEl) loadingEl.style.display = 'none';
      if (imageEl) imageEl.style.display = 'none';
      if (errorEl) {
        errorEl.style.display = 'flex';
        const errorText = errorEl.querySelector('span');
        if (errorText) errorText.textContent = message;
      }
    }

    // loadimage
    function loadRandomImage() {
      if (!container || !imageEl) return;

      // randomAPI
      const randomApi = apiList[Math.floor(Math.random() * apiList.length)];
      if (!randomApi) {
        showError('API配置无效');
        return;
      }

      // showloadstate
      if (loadingEl) loadingEl.style.display = 'flex';
      if (imageEl) imageEl.style.display = 'none';
      if (errorEl) errorEl.style.display = 'none';

      // CreateImageloadimage
      const img = new Image();
      
      // Add
      const apiUrl = randomApi.includes('?') 
        ? `${randomApi}&t=${Date.now()}` 
        : `${randomApi}?t=${Date.now()}`;

      // Set
      let timeout;
      let loadSuccess = false;

      img.onload = function() {
        if (loadSuccess) return; // Source comment translated from the original theme
        loadSuccess = true;
        clearTimeout(timeout);
        if (loadingEl) loadingEl.style.display = 'none';
        if (errorEl) errorEl.style.display = 'none';
        if (imageEl) {
          imageEl.src = img.src;
          imageEl.style.display = 'block';
          imageEl.style.opacity = '0';
          setTimeout(() => {
            imageEl.style.transition = 'opacity 0.3s ease';
            imageEl.style.opacity = '1';
          }, 10);
        }
      };

      img.onerror = function() {
        if (loadSuccess) return; // Source comment translated from the original theme
        clearTimeout(timeout);
        if (loadingEl) loadingEl.style.display = 'none';
        if (imageEl) imageEl.style.display = 'none';
        
        // API,
        if (apiList.length > 1) {
          const currentIndex = apiList.indexOf(randomApi);
          const nextIndex = (currentIndex + 1) % apiList.length;
          const nextApi = apiList[nextIndex];
          if (nextApi && nextApi !== randomApi) {
            setTimeout(() => {
              const nextImg = new Image();
              const nextApiUrl = nextApi.includes('?') 
                ? `${nextApi}&t=${Date.now()}` 
                : `${nextApi}?t=${Date.now()}`;
              let nextLoadSuccess = false;
              
              nextImg.onload = function() {
                if (nextLoadSuccess) return;
                nextLoadSuccess = true;
                if (loadingEl) loadingEl.style.display = 'none';
                if (errorEl) errorEl.style.display = 'none';
                if (imageEl) {
                  imageEl.src = nextImg.src;
                  imageEl.style.display = 'block';
                  imageEl.style.opacity = '0';
                  setTimeout(() => {
                    imageEl.style.transition = 'opacity 0.3s ease';
                    imageEl.style.opacity = '1';
                  }, 10);
                }
              };
              
              nextImg.onerror = function() {
                if (nextLoadSuccess) return;
                showError('所有API加载Failed');
              };
              
              nextImg.src = nextApiUrl;
            }, 500);
          } else {
            showError('加载Failed');
          }
        } else {
          showError('加载Failed');
        }
      };

      // Set
      timeout = setTimeout(() => {
        if (!loadSuccess) {
          img.onerror = null;
          img.onload = null;
          showError('加载超时');
        }
      }, 10000); // 10

      // load
      img.src = apiUrl;
    }

    // button
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        loadRandomImage();
      });
    }

    // load
    loadRandomImage();

    // Set,
    if (config.refreshInterval && config.refreshInterval > 0) {
      setInterval(loadRandomImage, config.refreshInterval * 1000);
    }
  }

  // Initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRandomImage);
  } else {
    initRandomImage();
  }

  // PJAX
  if (typeof window !== 'undefined') {
    document.addEventListener('pjax:complete', function() {
      setTimeout(initRandomImage, 100);
    });
  }
})();

