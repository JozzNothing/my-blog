/* * * postcontentlink * linkshow */

(function() {
  'use strict';

  // settings ()
  function parseConfigValue(value, defaultValue) {
    if (value === null || value === undefined) {
      return defaultValue;
    }
    
    // , Return
    if (Array.isArray(value)) {
      return value;
    }
    
    // , JSON
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        // failed, default
      }
    }
    
    return defaultValue;
  }

  // Read settings
  function getConfig() {
    if (window.siteConfig && window.siteConfig.linkCard) {
      const rawConfig = window.siteConfig.linkCard;
      const redirectConfig = rawConfig.redirect || {};
      
      const config = {
        enable: rawConfig.enable || false,
        cardMode: rawConfig.cardMode || 'external',
        openInNewTab: rawConfig.openInNewTab !== false,
        showArticleInfo: rawConfig.showArticleInfo !== false,
        showArticleTitle: rawConfig.showArticleTitle !== false,
        showArticleDate: rawConfig.showArticleDate !== false,
        showArticleSummary: rawConfig.showArticleSummary !== false,
        redirectPage: rawConfig.redirectPage !== false,
        replaceWhitelist: parseConfigValue(rawConfig.replaceWhitelist, []),
        pageWhitelist: parseConfigValue(rawConfig.pageWhitelist, []),
        elementWhitelist: parseConfigValue(rawConfig.elementWhitelist, []),
        redirectWhitelist: parseConfigValue(rawConfig.redirectWhitelist, []),
        redirect: {
          pagePath: redirectConfig.pagePath || '/go.html',
          countdown: redirectConfig.countdown !== undefined ? redirectConfig.countdown : 3,
          showCountdown: redirectConfig.showCountdown !== false,
          showButton: redirectConfig.showButton !== false,
          safeMessage: redirectConfig.safeMessage || '😃 This link comes from this site and is safe to open.'
        }
      };
      
      return config;
    }
    
    const defaultConfig = {
      enable: false,
      cardMode: 'external',
      openInNewTab: true,
      showArticleInfo: true,
      showArticleTitle: true,
      showArticleDate: true,
      showArticleSummary: true,
      redirectPage: true,
      replaceWhitelist: [],
      pageWhitelist: [],
      elementWhitelist: [],
      redirectWhitelist: []
    };
    return defaultConfig;
  }

  // CheckURLlink
  function isInternalLink(url) {
    if (!url) {
      return false;
    }
    try {
      const urlObj = new URL(url, window.location.origin);
      const isInternal = urlObj.origin === window.location.origin;
      return isInternal;
    } catch (e) {
      // Source comment translated from the original theme
      const isRelative = url.startsWith('/') || url.startsWith('#');
      return isRelative;
    }
  }

  // CheckURL
  function matchesWhitelist(url, whitelist) {
    if (!whitelist || whitelist.length === 0) {
      return false;
    }
    
    const matched = whitelist.some(pattern => {
      if (!pattern || pattern.trim() === '') return false;
      try {
        const regex = new RegExp(pattern);
        return regex.test(url);
      } catch (e) {
        return url.includes(pattern);
      }
    });
    
    return matched;
  }

  // post
  let articleInfoCache = null;
  
  // Getpost (Hugodata)
  async function getArticleInfo(url) {
    if (!isInternalLink(url)) return null;
    
    try {
      // URL (Removehash)
      const urlObj = new URL(url, window.location.origin);
      const normalizedUrl = urlObj.pathname;
      
      // , loadindex.json
      if (!articleInfoCache) {
        try {
          const response = await fetch('/index.json', { cache: 'no-store' });
          if (!response.ok) {
            return null;
          }
          articleInfoCache = await response.json();
        } catch (e) {
          return null;
        }
      }
      
      // post
      const article = articleInfoCache.find(item => {
        // URL ()
        const itemUrl = item.url || '';
        return itemUrl === normalizedUrl || 
               itemUrl === urlObj.pathname ||
               itemUrl.replace(/\/$/, '') === normalizedUrl.replace(/\/$/, '') ||
               normalizedUrl.endsWith(itemUrl) ||
               itemUrl.endsWith(normalizedUrl);
      });
      
      if (article) {
        return {
          title: article.title || '',
          date: article.date || '',
          description: article.description || '',
          url: article.url || ''
        };
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
  }

  // Createlink
  async function createLinkCard(link, config) {
    // hreflink (show)
    // originalHref, ; href
    const typeCheckHref = link.originalHref || link.href;
    const isInternal = isInternalLink(typeCheckHref);
    const cardType = isInternal ? 'internal' : 'external';
    
    // Checkshow
    if (config.cardMode === 'none') {
      return null;
    }
    
    if (config.cardMode === 'internal' && !isInternal) {
      return null;
    }
    
    if (config.cardMode === 'external' && isInternal) {
      return null;
    }
    
    const container = document.createElement('div');
    container.className = 'link-card-container';
    
    const card = document.createElement('a');
    card.className = `link-card-${cardType}`;
    card.href = link.href;
    
    if (config.openInNewTab) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }
    
    // header
    const header = document.createElement('div');
    header.className = 'link-card-header';
    
    const icon = document.createElement('i');
    icon.className = isInternal ? 'fas fa-link' : 'fas fa-external-link-alt';
    icon.classList.add('link-card-icon');
    
    const title = document.createElement('div');
    title.className = 'link-card-title';
    
    // linkshowpost, Getposttitle
    let articleInfo = null;
    if (isInternal && config.showArticleInfo) {
      articleInfo = await getArticleInfo(typeCheckHref);
      if (articleInfo && config.showArticleTitle && articleInfo.title) {
        title.textContent = articleInfo.title;
      } else {
        title.textContent = link.text || link.href;
      }
    } else {
      title.textContent = link.text || link.href;
    }
    
    header.appendChild(icon);
    header.appendChild(title);
    card.appendChild(header);
    
    // linkshowpost
    if (isInternal && config.showArticleInfo) {
      // showpost
      if (config.showArticleDate && articleInfo && articleInfo.date) {
        const dateDiv = document.createElement('div');
        dateDiv.className = 'link-card-date';
        const dateIcon = document.createElement('i');
        dateIcon.className = 'fas fa-calendar-alt';
        dateDiv.appendChild(dateIcon);
        dateDiv.appendChild(document.createTextNode(articleInfo.date));
        card.appendChild(dateDiv);
      }
      
      // showpost
      if (config.showArticleSummary && articleInfo && articleInfo.description) {
        const summaryDiv = document.createElement('div');
        summaryDiv.className = 'link-card-summary';
        summaryDiv.textContent = articleInfo.description;
        card.appendChild(summaryDiv);
      }
      
      // showURL (showpostshowURL)
      const urlDiv = document.createElement('div');
      urlDiv.className = 'link-card-url';
      const urlIcon = document.createElement('i');
      urlIcon.className = 'fas fa-globe';
      urlDiv.appendChild(urlIcon);
      urlDiv.appendChild(document.createTextNode(typeCheckHref));
      card.appendChild(urlDiv);
    } else if (!isInternal) {
      // linkshowURL (showURL, URL)
      const urlDiv = document.createElement('div');
      urlDiv.className = 'link-card-url';
      const urlIcon = document.createElement('i');
      urlIcon.className = 'fas fa-globe';
      urlDiv.appendChild(urlIcon);
      // showURL (), showcurrenthref
      const displayUrl = link.originalHref || link.href;
      urlDiv.appendChild(document.createTextNode(displayUrl));
      card.appendChild(urlDiv);
    }
    
    container.appendChild(card);
    
    return container;
  }

  // link
  async function processLinks(config) {
    // container
    let containers = [];
    
    if (config.elementWhitelist && config.elementWhitelist.length > 0) {
      config.elementWhitelist.forEach(selector => {
        if (!selector || selector.trim() === '') {
          return;
        }
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el && !containers.includes(el)) {
            containers.push(el);
          }
        });
      });
    } else {
      // defaultpostcontent
      const postContent = document.querySelector('.post-content');
      if (postContent) {
        containers.push(postContent);
      }
    }
    
    if (containers.length === 0) {
      // container, contentcontainer
      const fallbackContainers = [
        '.post-content',
        'article .content',
        '.content',
        'main article'
      ];
      
      for (const selector of fallbackContainers) {
        const el = document.querySelector(selector);
        if (el && !containers.includes(el)) {
          containers.push(el);
          break;
        }
      }
    }
    
    if (containers.length === 0) {
      return;
    }
    
    for (let containerIndex = 0; containerIndex < containers.length; containerIndex++) {
      const container = containers[containerIndex];
      const links = container.querySelectorAll('a[href]');
      
      for (let linkIndex = 0; linkIndex < links.length; linkIndex++) {
        const link = links[linkIndex];
        const href = link.getAttribute('href');
        if (!href || href.trim() === '') {
          continue;
        }
        
        // link
        if (link.hasAttribute('data-fancybox')) {
          continue;
        }
        if (link.hasAttribute('data-no-replace')) {
          continue;
        }
        if (link.classList.contains('no-replace')) {
          continue;
        }
        if (link.closest('.link-card-container')) {
          continue;
        }
        
        // link ()
        if (href.includes('/go.html?goUrl=') || href.includes('/go/?goUrl=')) {
          continue;
        }
        
        // Check
        if (config.replaceWhitelist && config.replaceWhitelist.length > 0) {
          if (matchesWhitelist(href, config.replaceWhitelist)) {
            continue; // ,
          }
        }
        
        const isInternal = isInternalLink(href);
        
        // href,
        const originalHref = href;
        let currentHref = href; // currenthref (Update)
        let hrefUpdated = false; // hrefUpdate
        
        // link:
        if (!isInternal && config.redirectPage) {
          if (!config.redirect) {
            // redirect settings,
          } else {
            // Check
            if (config.redirectWhitelist && config.redirectWhitelist.length > 0) {
              if (matchesWhitelist(href, config.redirectWhitelist)) {
                // , show
                const redirectPath = config.redirect?.pagePath || '/go.html';
                const goUrl = `${redirectPath}?goUrl=${encodeURIComponent(href)}&type=goDown`;
                link.href = goUrl;
                currentHref = link.href;
                hrefUpdated = true;
                continue;
              }
            }
            
            // Source comment translated from the original theme
            const redirectPath = config.redirect?.pagePath || '/go.html';
            const goUrl = `${redirectPath}?goUrl=${encodeURIComponent(href)}&type=goDown`;
            link.href = goUrl;
            currentHref = link.href;
            hrefUpdated = true;
          }
        }
        
        // link
        if (config.enable && config.cardMode !== 'none') {
          // show, href (Updatehreflink)
          const cardDisplayCheckHref = originalHref;
          const cardDisplayIsInternal = isInternalLink(cardDisplayCheckHref);
          
          const shouldShowCard = 
            (config.cardMode === 'all') ||
            (config.cardMode === 'internal' && cardDisplayIsInternal) ||
            (config.cardMode === 'external' && !cardDisplayIsInternal);
          
          if (shouldShowCard) {
            // Create, Updatehref (URL),
            const cardHref = hrefUpdated ? link.href : originalHref;
            const card = await createLinkCard({
              href: cardHref,
              originalHref: originalHref,
              text: link.textContent.trim()
            }, config);
            
            if (card) {
              // hidelink
              link.style.display = 'none';
              // link
              link.parentNode.insertBefore(card, link.nextSibling);
            }
          }
        }
      }
    }
  }

  // Initialize
  function init() {
    const config = getConfig();
    
    if (!config.enable && !config.redirectPage) {
      return; // enable
    }
    
    // Checkpage
    if (config.pageWhitelist && config.pageWhitelist.length > 0) {
      const currentPath = window.location.pathname;
      
      const shouldProcess = config.pageWhitelist.some(pattern => {
        if (!pattern || pattern.trim() === '') {
          return false;
        }
        try {
          const regex = new RegExp(pattern);
          return regex.test(currentPath);
        } catch (e) {
          return currentPath.includes(pattern);
        }
      });
      
      if (!shouldProcess) {
        return; // page
      }
    }
    
    // link
    async function doProcess() {
      // , contentRender
      setTimeout(async () => {
        await processLinks(config);
      }, 200);
    }
    
    // contentload
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        doProcess();
      });
    } else {
      // DOMload,
      doProcess();
    }
  }

  // Initialize
  init();

  // PJAX
  document.addEventListener('pjax:complete', function() {
    setTimeout(() => {
      const config = getConfig();
      
      if (config.enable || config.redirectPage) {
        // Checkpage
        if (config.pageWhitelist && config.pageWhitelist.length > 0) {
          const currentPath = window.location.pathname;
          const shouldProcess = config.pageWhitelist.some(pattern => {
            if (!pattern || pattern.trim() === '') return false;
            try {
              const regex = new RegExp(pattern);
              return regex.test(currentPath);
            } catch (e) {
              return currentPath.includes(pattern);
            }
          });
          
          if (!shouldProcess) {
            return; // page
          }
        }
        
        (async () => {
          await processLinks(config);
        })();
      }
    }, 200);
  });

})();

