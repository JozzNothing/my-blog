/* * * sidebarcomponent - JavaScript * API (nsmao) (jinrishici) */

(function() {
  'use strict';

  // currentAPI
  let currentApiType = null;
  let jinrishiciLoaded = false;

  function initHitokoto() {
    // Checkcomponent
    const hitokotoCard = document.querySelector('.hitokoto-card');
    if (!hitokotoCard) {
      return;
    }

    // Checksettings
    const config = window.hitokotoConfig || {};
    if (!config.enabled) {
      return;
    }

    const sentenceEl = document.getElementById('hitokoto-sentence');
    const fromEl = document.getElementById('hitokoto-from');

    if (!sentenceEl) {
      return;
    }

    // Get
    const apiType = config.apiType || 'nsmao';
    currentApiType = apiType;

    if (apiType === 'nsmao' && config.nsmao && config.nsmao.apiKey) {
      // API
      fetchNsmaoHitokoto(config.nsmao, sentenceEl, fromEl, config.showFrom).catch(() => {
        // APIfailed, API ()
        fallbackToJinrishici(sentenceEl, fromEl, config.showFrom);
      });
    } else {
      // API
      loadJinrishici(sentenceEl, fromEl, config.showFrom);
    }
  }

  // GetAPI
  async function fetchNsmaoHitokoto(config, sentenceEl, fromEl, showFrom) {
    try {
      // URL, URLkey
      const apiUrl = config.apiUrl || 'https://api.nsmao.net/api/history/query';
      const url = `${apiUrl}?key=${encodeURIComponent(config.apiKey)}`;
      
      // api.nsmao.net/api/history/query';
      const response = await fetch(url, {
        method: 'GET'
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API错误响应:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      
      // GET
      if (result.code && result.code !== 200) {
        throw new Error(result.msg || result.message || 'API返回错误');
      }
      
      // Checkerror
      let content = null;
      let from = null;
      
      if (result.data && typeof result.data === 'object') {
        // : data, ,
        const entries = Object.entries(result.data);
        if (entries.length > 0) {
          // datarandom
          const randomIndex = Math.floor(Math.random() * entries.length);
          const [year, event] = entries[randomIndex];
          content = event;
          from = year;
        }
      }

      if (content) {
        sentenceEl.innerHTML = escapeHtml(content);
        if (showFrom && fromEl && from) {
          fromEl.textContent = from;
          fromEl.style.display = 'block';
        } else if (fromEl) {
          fromEl.style.display = 'none';
        }
      } else {
        console.error('API返回数据:', result);
        throw new Error('API返回格式不正确，未找到Content字段');
      }
    } catch (error) {
      console.error('获取青桔APIQuoteFailed:', error);
      throw error;
    }
  }


  // random
  function loadJinrishici(sentenceEl, fromEl, showFrom) {
    if (jinrishiciLoaded) {
      // loadAPI
      if (window.jinrishici && window.jinrishici.load) {
        window.jinrishici.load(function(result) {
          if (result && result.data) {
            sentenceEl.innerHTML = escapeHtml(result.data.content);
            if (showFrom && fromEl && result.data.origin) {
              fromEl.textContent = result.data.origin.title || result.data.origin.dynasty + '·' + result.data.origin.author;
              fromEl.style.display = 'block';
            } else if (fromEl) {
              fromEl.style.display = 'none';
            }
          }
        });
      }
      return;
    }

    // load,
    const script = document.createElement('script');
    script.src = 'https://sdk.jinrishici.com/v2/browser/jinrishici.js';
    script.charset = 'utf-8';
    script.onload = function() {
      jinrishiciLoaded = true;
      if (window.jinrishici && window.jinrishici.load) {
        window.jinrishici.load(function(result) {
          if (result && result.data) {
            sentenceEl.innerHTML = escapeHtml(result.data.content);
            if (showFrom && fromEl && result.data.origin) {
              fromEl.textContent = result.data.origin.title || result.data.origin.dynasty + '·' + result.data.origin.author;
              fromEl.style.display = 'block';
            } else if (fromEl) {
              fromEl.style.display = 'none';
            }
          }
        });
      }
    };
    script.onerror = function() {
      sentenceEl.innerHTML = '<span class="hitokoto-error">加载Failed，请稍后重试</span>';
    };
    document.head.appendChild(script);
  }

  // loadSDK
  function fallbackToJinrishici(sentenceEl, fromEl, showFrom) {
    if (currentApiType === 'jinrishici') {
      return; // sdk.jinrishici.com/v2/browser/jinrishici.js';
    }
    loadJinrishici(sentenceEl, fromEl, showFrom);
  }

  // :
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ,
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHitokoto);
  } else {
    initHitokoto();
  }

  // HTML
  document.addEventListener('pjax:complete', function() {
    setTimeout(initHitokoto, 100);
  });
})();

