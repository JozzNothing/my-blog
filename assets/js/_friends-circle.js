/* * * * post */

(function() {
  'use strict';

  // (, )
  let config;


  // Initialize (, PJAX)
  function initFriendsCircle() {
    // page, Return
    if (!document.querySelector('.friends-circle-page')) {
      return;
    }
    
    // loadsettings, settings (PJAX)
    if (!reloadConfig()) {
      console.error('[Friends Feed] Unable to load config');
      showEmptyState();
      return;
    }
    
    // Clean upstate
    cleanupFriendsCircle();
    
    // loaddata
    loadFriendsData().then(() => {
      if (allArticles.length === 0) {
        showEmptyState();
        return;
      }

      // post (Initializetabs, showpost)
      organizeArticlesByGroup();

      // Initializetabs (postshow)
      initGroupTabs();

      // showpostlist (current)
      displayArticles(config.initialDisplayCount || 20);

      // Initializeloadbutton
      initLoadMoreButton();
    }).catch(error => {
      console.error('[Friends Feed] Failed to load data:', error);
      showEmptyState();
    });
  }

  // Source comment translated from the original theme
  let allArticles = [];  // postdata
  let displayedCount = 0;  // showpost
  let currentGroupFilter = 'all';  // current ('all'all)
  let groups = [];  // list (post)
  let articlesByGroup = {};  // post
  let allGroups = [];  // (data, post)
  let siteColorMap = {};  // color (randomcolor)
  let groupColorMap = {};  // color (tabsrandomcolor)

  /* * * Clean uppagestate (PJAX) */
  function cleanupFriendsCircle() {
    // Source comment translated from the original theme
    allArticles = [];
    displayedCount = 0;
    currentGroupFilter = 'all';
    groups = [];
    articlesByGroup = {};
    allGroups = [];
    siteColorMap = {};
    groupColorMap = {};
    
    // DOM
    const grid = document.getElementById('articles-grid');
    if (grid) {
      grid.innerHTML = '';
    }
    
    const loadingState = document.getElementById('loading-state');
    if (loadingState) {
      loadingState.style.display = 'block';
    }
    
    const emptyState = document.getElementById('empty-state');
    if (emptyState) {
      emptyState.style.display = 'none';
    }
    
    const loadMoreContainer = document.getElementById('load-more-container');
    if (loadMoreContainer) {
      loadMoreContainer.style.display = 'none';
    }
  }

  /* * * Read settings (PJAXUpdatesettings) */
  function reloadConfig() {
    const configElement = document.getElementById('friends-circle-config');
    if (!configElement) {
      return false;
    }

    try {
      const configText = configElement.textContent;
      const newConfig = JSON.parse(configText);
      
      // linksGroups: , JSON
      if (typeof newConfig.linksGroups === 'string') {
        try {
          newConfig.linksGroups = JSON.parse(newConfig.linksGroups);
        } catch (e) {
          newConfig.linksGroups = [];
        }
      }
      
      // groupArticleDays: , JSON
      if (typeof newConfig.groupArticleDays === 'string') {
        try {
          newConfig.groupArticleDays = JSON.parse(newConfig.groupArticleDays);
        } catch (e) {
          newConfig.groupArticleDays = [];
        }
      }
      
      // groupArticleDays
      if (!Array.isArray(newConfig.groupArticleDays)) {
        newConfig.groupArticleDays = [];
      }
      
      // Clean upsettings: Remove (Hugo jsonify )
      if (typeof newConfig.cardColorMode === 'string') {
        newConfig.cardColorMode = newConfig.cardColorMode.replace(/^["']+|["']+$/g, '');
      }
      if (typeof newConfig.tabColorMode === 'string') {
        newConfig.tabColorMode = newConfig.tabColorMode.replace(/^["']+|["']+$/g, '');
      }
      if (typeof newConfig.cardCustomColor === 'string') {
        newConfig.cardCustomColor = newConfig.cardCustomColor.replace(/^["']+|["']+$/g, '');
      }
      if (typeof newConfig.tabCustomColor === 'string') {
        newConfig.tabCustomColor = newConfig.tabCustomColor.replace(/^["']+|["']+$/g, '');
      }
      
      // settings, default
      if (!newConfig.cardColorMode) {
        newConfig.cardColorMode = 'transparent';
      }
      if (!newConfig.tabColorMode) {
        newConfig.tabColorMode = 'default';
      }
      
      // linksGroups
      if (!Array.isArray(newConfig.linksGroups)) {
        newConfig.linksGroups = [];
      }
      
      // Updatesettings
      config = newConfig;
      return true;
    } catch (e) {
      console.error('Failed to parse Friends Feed config:', e);
      return false;
    }
  }

  /* * * loaddata * allJSONGetdata */
  async function loadFriendsData() {
    allArticles = [];
    
    // JSONloaddata
    if (config.preGeneratedJsonUrl && config.preGeneratedJsonUrl.trim()) {
      try {
        // Clean up URL, Remove
        let jsonUrl = String(config.preGeneratedJsonUrl).trim();
        // Remove ( JSON )
        jsonUrl = jsonUrl.replace(/^["']+|["']+$/g, '');
        
        const jsonArticles = await loadFromPreGeneratedJson(jsonUrl);
        // AddJSONpost
        allArticles.push(...jsonArticles);
      } catch (error) {
        console.error('从JSONFailed to load data:', error.message);
        throw error;
      }
    }
    
    // post ()
    if (allArticles.length > 0) {
      allArticles.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateB - dateA;
      });
    }
  }

  /* * * JSONloaddata * @param {string} jsonUrl - JSONURL * @returns {Array} post */
  async function loadFromPreGeneratedJson(jsonUrl) {
    const articles = [];
    
    try {
      const response = await fetch(jsonUrl, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-cache',
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`JSON request failed: ${response.status} ${response.statusText}`);
      }

      const jsonData = await response.json();
      
      // JSON
      let jsonArticles = [];
      if (Array.isArray(jsonData)) {
        jsonArticles = jsonData;
      } else if (jsonData.articles && Array.isArray(jsonData.articles)) {
        jsonArticles = jsonData.articles;
      } else if (jsonData.friends && Array.isArray(jsonData.friends)) {
        jsonArticles = jsonData.friends;
      } else {
        throw new Error('Unsupported JSON format. Expected an articles array or a top-level array.');
      }

      // postdata
      jsonArticles.forEach(article => {
        if (article && (article.title || article.link)) {
          // Source comment translated from the original theme
          let articleDate = article.date;
          if (typeof articleDate === 'string') {
            articleDate = parseDate(articleDate);
          } else if (!(articleDate instanceof Date)) {
            articleDate = new Date();
          }

          articles.push({
            title: article.title || 'Untitled',
            link: article.link || article.url || '',
            date: articleDate,
            siteName: article.siteName || article.site || article.name || 'Unknown site',
            siteUrl: article.siteUrl || article.url || '',
            siteAvatar: article.siteAvatar || article.avatar || '/img/avatar.png',
            siteGroup: article.siteGroup || article.group || 'Ungrouped',
            description: article.description || '',
            author: article.author || ''
          });
        }
      });

      
    } catch (error) {
      console.error('加载预生成JSONFailed:', error);
      throw error;
    }
    
    return articles;
  }
  /* * * (JSONload) */
  function parseDate(dateString) {
    if (!dateString) {
      return new Date();
    }
    
    // Date, Return
    if (dateString instanceof Date) {
      return dateString;
    }
    
    // ,
    if (typeof dateString === 'string') {
      const cleaned = dateString.trim().replace(/\s+/g, ' ');
      const date = new Date(cleaned);
      
      // failed, Returncurrent
      if (isNaN(date.getTime())) {
        return new Date();
      }
      
      return date;
    }
    
    return new Date();
  }

  /* * * Getpostshowsettings * @param {string} groupName - * @returns {number} */
  function getGroupArticleDays(groupName) {
    if (!groupName) {
      return config.defaultArticleDays || 3;
    }
    
    // groupArticleDays
    if (!config.groupArticleDays || !Array.isArray(config.groupArticleDays)) {
      return config.defaultArticleDays || 3;
    }
    
    // settings ()
    for (const groupConfig of config.groupArticleDays) {
      if (groupConfig && groupConfig.name && typeof groupConfig.days === 'number') {
        const configName = String(groupConfig.name).trim();
        const currentGroupName = String(groupName).trim();
        
        // Source comment translated from the original theme
        if (configName === currentGroupName) {
          return groupConfig.days;
        }
        
        // : settings, settings
        if (currentGroupName.includes(configName) || configName.includes(currentGroupName)) {
          return groupConfig.days;
        }
      }
    }
    
    // settings, default
    return config.defaultArticleDays || 3;
  }

  /* * * post (links.yamlsettings, ) */
  function organizeArticlesByGroup() {
    articlesByGroup = {};
    
    // settingsGetlinks.yamllist
    let linksGroups = config.linksGroups || [];
    
    // linksGroups
    if (!Array.isArray(linksGroups)) {
      linksGroups = [];
    }
    
    // Source comment translated from the original theme
    const siteNameToGroupMap = {};
    if (Array.isArray(linksGroups)) {
      linksGroups.forEach(group => {
        if (group && group.name && group.links && Array.isArray(group.links)) {
          group.links.forEach(link => {
            if (link && link.name) {
              // key, value
              siteNameToGroupMap[link.name] = group.name;
            }
          });
        }
      });
    }
    
    // links.yamllist ()
    const groupsFromLinks = Array.isArray(linksGroups) 
      ? linksGroups.map(group => group && group.name ? group.name : null).filter(name => name !== null)
      : [];
    
    // links.yamlsettings, postdata ()
    if (!groupsFromLinks || groupsFromLinks.length === 0) {
      const groupSet = new Set();
      allArticles.forEach(article => {
        const group = article.siteGroup || 'Ungrouped';
        groupSet.add(group);
      });
      groups = Array.from(groupSet).sort();
    } else {
      // links.yamlsettings
      groups = [...groupsFromLinks];
    }
    
    // Initialize
    groups.forEach(group => {
      articlesByGroup[group] = [];
    });
    
    // Getcurrent
    const now = new Date();
    
    // post, ,
    allArticles.forEach(article => {
      // postsiteGroup, siteName
      let articleGroup = article.siteGroup;
      
      // postsiteGroup, siteName
      if (!articleGroup && article.siteName) {
        articleGroup = siteNameToGroupMap[article.siteName];
      }
      
      // , ""
      if (!articleGroup) {
        articleGroup = 'Ungrouped';
      }
      
      // Checkpostlinks.yamllist
      // , "" (""list, Addlist)
      if (!groups.includes(articleGroup)) {
        if (!groups.includes('Ungrouped')) {
          groups.push('Ungrouped');
          articlesByGroup['Ungrouped'] = [];
        }
        articleGroup = 'Ungrouped';
      }
      
      // Source comment translated from the original theme
      if (!articlesByGroup[articleGroup]) {
        articlesByGroup[articleGroup] = [];
      }
      
      // Getsettings
      const days = getGroupArticleDays(articleGroup);
      const cutoffDate = new Date(now);
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      // Checkpost
      const articleDate = new Date(article.date);
      if (articleDate >= cutoffDate) {
        articlesByGroup[articleGroup].push(article);
      }
    });
    
    
    // (post)
    groups.forEach(group => {
      if (!articlesByGroup[group]) {
        articlesByGroup[group] = [];
      }
    });
    
    // post
    Object.keys(articlesByGroup).forEach(group => {
      if (articlesByGroup[group].length > 0) {
        articlesByGroup[group].sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateB - dateA;
        });
      }
    });
    
    // Save, showtabs (links.yaml)
    allGroups = [...groups];
    
    // Source comment translated from the original theme
  }

  /* * * Getcurrentpostlist */
  function getFilteredArticles() {
    if (currentGroupFilter === 'all') {
      // "all": Returnpost ()
      const allFilteredArticles = [];
      Object.keys(articlesByGroup).forEach(group => {
        if (articlesByGroup[group] && Array.isArray(articlesByGroup[group])) {
          allFilteredArticles.push(...articlesByGroup[group]);
        }
      });
      // ()
      allFilteredArticles.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateB - dateA;
      });
      return allFilteredArticles;
    } else {
      return articlesByGroup[currentGroupFilter] || [];
    }
  }

  /* * * showpostlist (current) */
  function displayArticles(count) {
    const grid = document.getElementById('articles-grid');
    const loadingState = document.getElementById('loading-state');
    const emptyState = document.getElementById('empty-state');

    if (!grid) return;

    // hideloadstate
    if (loadingState) {
      loadingState.style.display = 'none';
    }

    // Getcurrentpost
    const filteredArticles = getFilteredArticles();

    if (filteredArticles.length === 0) {
      if (emptyState) {
        emptyState.style.display = 'block';
        if (currentGroupFilter === 'all') {
          emptyState.innerHTML = '<p>No post data</p>';
        } else {
          emptyState.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
              <p style="font-size: 1.1rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                分组"${escapeHtml(currentGroupFilter)}"No post data
              </p>
              <p style="font-size: 0.9rem; color: var(--text-tertiary); opacity: 0.8;">
                该分组下No post data
              </p>
            </div>
          `;
        }
      }
      return;
    }

    if (emptyState) {
      emptyState.style.display = 'none';
    }

    const articlesToShow = filteredArticles.slice(displayedCount, displayedCount + count);
    
    articlesToShow.forEach(article => {
      const card = createArticleCard(article);
      grid.appendChild(card);
    });

    displayedCount += articlesToShow.length;

    // Checkpost
    updateLoadMoreButton();
  }

  /* * * Getcolor (randomcolor) */
  function getSiteColorIndex(siteName) {
    if (!siteName) return 1;
    
    // color, Return
    if (siteColorMap[siteName]) {
      return siteColorMap[siteName];
    }
    
    // Calculatecolor (, color)
    let hash = 0;
    for (let i = 0; i < siteName.length; i++) {
      hash = ((hash << 5) - hash) + siteName.charCodeAt(i);
      hash = hash & hash; // Convert to 32bit integer
    }
    const colorIndex = Math.abs(hash % 8) + 1;
    
    // Convert to 32bit integer
    siteColorMap[siteName] = colorIndex;
    
    return colorIndex;
  }

  /* Save */
  function getGroupColorIndex(groupName) {
    if (!groupName) return 1;
    
    // * * Getcolor (tabsrandomcolor)
    if (groupColorMap[groupName]) {
      return groupColorMap[groupName];
    }
    
    // color, Return
    let hash = 0;
    for (let i = 0; i < groupName.length; i++) {
      hash = ((hash << 5) - hash) + groupName.charCodeAt(i);
      hash = hash & hash; // Convert to 32bit integer
    }
    const colorIndex = Math.abs(hash % 8) + 1;
    
    // Calculatecolor (, color)
    groupColorMap[groupName] = colorIndex;
    
    return colorIndex;
  }

  /* Convert to 32bit integer */
  function createArticleCard(article) {
    const card = document.createElement('a');
    card.className = 'article-card';
    card.href = article.link;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';

    // Save
    const cardColorMode = String(config.cardColorMode || '').replace(/^["']+|["']+$/g, '');
    if (cardColorMode === 'random') {
      const colorIndex = getSiteColorIndex(article.siteName);
      card.classList.add(`color-${colorIndex}`);
    } else if (cardColorMode === 'custom' && config.cardCustomColor) {
      card.classList.add('custom-color');
      const customColor = String(config.cardCustomColor || '').replace(/^["']+|["']+$/g, '');
      card.style.backgroundColor = customColor;
    }

    card.innerHTML = `
      <div class="article-card-avatar">
        <img src="${article.siteAvatar || '/img/avatar.png'}" 
             alt="${article.siteName}" 
             onerror="this.src='/img/avatar.png'">
      </div>
      <div class="article-card-info">
        <div class="article-card-site">${escapeHtml(article.siteName)}</div>
        <h3 class="article-card-title">${escapeHtml(article.title)}</h3>
        <div class="article-card-date">${formatDate(article.date)}</div>
      </div>
    `;

    return card;
  }


  /* * * Createpost */
  function initGroupTabs() {
    const groupsContainer = document.getElementById('friends-circle-groups');
    if (!groupsContainer) {
      return;
    }

    const tabsToShow = groups;

    // settingsbackgroundstyles
    tabsToShow.forEach(groupName => {
      // * * Initializetabs
      if (groupsContainer.querySelector(`[data-group="${groupName}"]`)) {
        return;
      }
      
      const tab = document.createElement('button');
      tab.className = 'group-tab';
      tab.setAttribute('data-group', groupName);
      
      // Addtabs ("all")
      const tabColorMode = String(config.tabColorMode || '').replace(/^["']+|["']+$/g, '');
      if (tabColorMode === 'random') {
        const colorIndex = getGroupColorIndex(groupName);
        tab.classList.add(`tab-color-${colorIndex}`);
      } else if (tabColorMode === 'custom' && config.tabCustomColor) {
        tab.classList.add('tab-custom-color');
        const customColor = String(config.tabCustomColor || '').replace(/^["']+|["']+$/g, '');
        tab.style.backgroundColor = customColor;
      }
      
      // Checktabs
      const articleCount = articlesByGroup[groupName] ? articlesByGroup[groupName].length : 0;
      const countBadge = articleCount > 0 ? `<span style="margin-left: 0.5rem; font-size: 0.75rem; opacity: 0.7;">(${articleCount})</span>` : '';
      
      tab.innerHTML = `<span>${escapeHtml(groupName)}${countBadge}</span>`;
      tab.addEventListener('click', () => switchGroup(groupName));
      groupsContainer.appendChild(tab);
    });

    // settingsbackgroundstyles
    const allTab = groupsContainer.querySelector('[data-group="all"]');
    if (allTab) {
      allTab.addEventListener('click', () => switchGroup('all'));
    }

    // showpost
    if (currentGroupFilter === 'all') {
      groupsContainer.classList.add('show-all-active');
    }

  }

  /* "all"tabsClick event */
  function switchGroup(groupName) {
    if (currentGroupFilter === groupName) return;

    currentGroupFilter = groupName;
    
    // current"all", Initializeshowtabsbackground
    const groupsContainer = document.getElementById('friends-circle-groups');
    
    // * *
    const tabs = document.querySelectorAll('.group-tab');
    tabs.forEach(tab => {
      if (tab.getAttribute('data-group') === groupName) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Gettabscontainer
    // Updatetabsstate
    if (groupName === 'all' && groupsContainer) {
      groupsContainer.classList.add('show-all-active');
    } else if (groupsContainer) {
      groupsContainer.classList.remove('show-all-active');
    }

    // "all", containerAddtabsshowbackground
    displayedCount = 0;
    
    // , Removetabsshowbackground
    const grid = document.getElementById('articles-grid');
    if (grid) {
      grid.innerHTML = '';
    }


    // show
    displayArticles(config.initialDisplayCount || 20);
    
    // currentshowpost
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  /* showpost */
  function initLoadMoreButton() {
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (!loadMoreBtn) return;

    loadMoreBtn.addEventListener('click', () => {
      const loadMoreCount = config.loadMoreCount || 10;
      displayArticles(loadMoreCount);
    });

    updateLoadMoreButton();
  }

  /* Source comment translated from the original theme */
  function updateLoadMoreButton() {
    const container = document.getElementById('load-more-container');
    const loadMoreBtn = document.getElementById('load-more-btn');

    if (!container || !loadMoreBtn) return;

    // * * Initializeloadbutton
    const filteredArticles = getFilteredArticles();

    if (displayedCount >= filteredArticles.length) {
      container.style.display = 'none';
    } else {
      container.style.display = 'block';
      const remaining = filteredArticles.length - displayedCount;
      const btnText = loadMoreBtn.querySelector('span');
      if (btnText) {
        btnText.textContent = `Read more (remaining ${remaining} 篇)`;
      }
    }
  }

  /* * * Updateloadbuttonshowstate */
  function showEmptyState() {
    const loadingState = document.getElementById('loading-state');
    const emptyState = document.getElementById('empty-state');

    if (loadingState) {
      loadingState.style.display = 'none';
    }
    if (emptyState) {
      emptyState.style.display = 'block';
    }
  }

  /* Getcurrentpost */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /* * * showstate */
  function formatDate(date) {
    if (!date) return '';
    
    const d = new Date(date);
    if (isNaN(d.getTime())) return '';

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }


  // * * : HTML
  window.initFriendsCircle = initFriendsCircle;

  // * * :
  let initAttempts = 0;
  const maxInitAttempts = 100; // Initialize, PJAX
  
  function tryInit() {
    // Initialize ()
    if (!document.querySelector('.friends-circle-page')) {
      return;
    }
    
    // 100 (5)
    const configElement = document.getElementById('friends-circle-config');
    const configText = configElement ? configElement.textContent : null;
    
    // page, Return
    let configValid = false;
    if (configText && configText.trim()) {
      try {
        const testConfig = JSON.parse(configText);
        if (testConfig && typeof testConfig === 'object') {
          configValid = true;
        }
      } catch (e) {
        // Checksettings
        configValid = false;
      }
    }
    
    if (configElement && configValid) {
      // settingscontent (JSON)
      initAttempts = 0; // JSONfailed, settings
      initFriendsCircle();
    } else {
      // settings, Initialize
      initAttempts++;
      if (initAttempts < maxInitAttempts) {
        setTimeout(tryInit, 50);
      } else {
        console.error('Friends Feed初始化Failed：Config element not found or timed out');
        if (configElement) {
          console.error('Config element exists but content is invalid:', configText);
        } else {
          console.error('Config element does not exist');
        }
        showEmptyState();
      }
    }
  }

  // Source comment translated from the original theme
  function startInit() {
    // settings,
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(tryInit, 0);
      });
    } else {
      // Initialize ()
      // DOMload, DOMContentLoaded
      if (window.requestAnimationFrame) {
        requestAnimationFrame(() => {
          setTimeout(tryInit, 0);
        });
      } else {
        setTimeout(tryInit, 0);
      }
    }
    
    // DOM, Initialize
    if (document.readyState !== 'complete') {
      window.addEventListener('load', () => {
        setTimeout(tryInit, 100);
      });
    }
  }

  // requestAnimationFrame DOMRender
  startInit();

  // : window.load (load)
  document.addEventListener('pjax:complete', function() {
    // Initialize
    initAttempts = 0;
    // PJAXReinitialize (, reinitializePage)
    setTimeout(() => {
      tryInit();
    }, 100);
  });

})();

