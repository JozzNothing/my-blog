// commentsdanmaku
(function() {
  'use strict';
  
  // commentsdanmaku
  class CommentDanmaku {
    constructor(container) {
      this.container = container;
      this.danmakuItems = [];
      this.comments = [];
      this.isActive = false;
      this.updateTimer = null;
      this.config = window.siteConfig?.danmaku || {};
      this.artalkConfig = window.siteConfig || {};
      
      // danmakusettings
      this.speed = this.config.speed || 3;
      this.fontSize = this.config.fontSize || 16;
      this.opacity = this.config.opacity || 0.9;
      this.maxCount = this.config.maxCount || 50;
      this.updateInterval = this.config.updateInterval || 30000;
      this.showAvatar = this.config.showAvatar !== false;
      this.showTime = this.config.showTime !== false;
      this.loop = this.config.loop !== false;  // Source comment translated from the original theme
      this.randomPosition = this.config.randomPosition !== false;  // randomposition
      this.colorful = this.config.colorful !== false;  // danmaku
      this.antiOverlap = this.config.antiOverlap !== false;  // Source comment translated from the original theme
      
      // danmakucolor
      this.colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
        '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
        '#F8B500', '#FF69B4', '#00CED1', '#FFD700',
        '#E74C3C', '#3498DB', '#2ECC71', '#F39C12',
        '#9B59B6', '#1ABC9C', '#E67E22', '#16A085'
      ];
      
      // danmaku
      this.tracks = [];
      this.trackHeight = 60; // height
      this.initTracks();
      
      // Source comment translated from the original theme
      this.allComments = [];  // comments
      this.displayedComments = new Set();  // showcommentsID
      
      // Source comment translated from the original theme
      this.activeDanmakus = [];  // currentdanmaku
    }
    
    initTracks() {
      const trackCount = Math.floor((window.innerHeight - 100) / this.trackHeight);
      this.tracks = Array(trackCount).fill(null).map(() => ({
        occupied: false,
        lastDanmakuTime: 0
      }));
    }
    
    // Yposition ()
    checkOverlap(y, danmakuHeight = 60) {
      if (!this.antiOverlap) return false;
      
      const now = Date.now();
      const safeDistance = 12; // ()
      const totalHeight = danmakuHeight + safeDistance; // 70-72px
      
      // 70-72px
      for (let item of this.activeDanmakus) {
        // Checkcurrentdanmaku
        const distance = Math.abs(item.y - y);
        
        // Calculate
        if (distance < totalHeight) {
          // height, Checkposition
          const timeElapsed = (now - item.startTime) / 1000; // CalculatedanmakucurrentXposition
          const itemX = window.innerWidth - (item.speed * 50 * timeElapsed);
          
          // Source comment translated from the original theme
          const newX = window.innerWidth;
          
          // CalculatedanmakuXposition ()
          const horizontalGap = newX - itemX;
          
          // Calculatedanmakuspacing
          if (itemX > -item.width) {
            // danmaku
            const minHorizontalGap = Math.max(item.width, 200); // Calculatedanmakuwidth (danmaku)
            
            // 200pxdanmakuwidth
            if (horizontalGap < minHorizontalGap) {
              return true;
            }
          }
        }
      }
      
      return false;
    }
    
    // spacing,
    getYPosition() {
      if (this.randomPosition) {
        // GetYposition ()
        const minY = 50;
        const maxY = window.innerHeight - 100;
        
        // randomposition: heightrandom
        if (this.antiOverlap) {
          let attempts = 0;
          const maxAttempts = 50; // enable, position
          
          while (attempts < maxAttempts) {
            const y = minY + Math.random() * (maxY - minY);
            if (!this.checkOverlap(y)) {
              return y;
            }
            attempts++;
          }
          
          // 50
          // 50,
          for (let i = 0; i < this.tracks.length; i++) {
            if (!this.tracks[i].occupied) {
              return { trackIndex: i, y: 50 + i * this.trackHeight, fallback: true };
            }
          }
          
          // Source comment translated from the original theme
          const now = Date.now();
          let oldestTrack = 0;
          let oldestTime = this.tracks[0].lastDanmakuTime;
          
          for (let i = 1; i < this.tracks.length; i++) {
            if (this.tracks[i].lastDanmakuTime < oldestTime) {
              oldestTime = this.tracks[i].lastDanmakuTime;
              oldestTrack = i;
            }
          }
          
          return { trackIndex: oldestTrack, y: 50 + oldestTrack * this.trackHeight, fallback: true };
        }
        
        return minY + Math.random() * (maxY - minY);
      } else {
        // ,
        const now = Date.now();
        for (let i = 0; i < this.tracks.length; i++) {
          if (!this.tracks[i].occupied && now - this.tracks[i].lastDanmakuTime > 2000) {
            return { trackIndex: i, y: 50 + i * this.trackHeight };
          }
        }
        // :
        const trackIndex = Math.floor(Math.random() * this.tracks.length);
        return { trackIndex: trackIndex, y: 50 + trackIndex * this.trackHeight };
      }
    }
    
    // , random
    async fetchComments() {
      try {
        const server = this.artalkConfig.artalkServer;
        const site = this.artalkConfig.artalkSite;
        
        if (!server || !site) {
          return [];
        }
        
        // Getcommentsdata
        const scope = this.config.scope || 'all';
        const currentPage = window.siteConfig?.currentPage || {};
        let url;
        
        if (scope === 'all') {
          // scopesettingsAPI
          url = `${server}/api/v2/stats/latest_comments?site_name=${encodeURIComponent(site)}&limit=${this.maxCount}`;
        } else {
          // comments - latest_comments API
          const params = new URLSearchParams({
            site_name: site,
            limit: this.maxCount.toString(),
            offset: '0'
          });
          
          if (scope === 'page' && currentPage.url) {
            params.append('page_key', currentPage.url);
          } else if (scope === 'post' && currentPage.type === 'posts' && currentPage.url) {
            params.append('page_key', currentPage.url);
          }
          
          url = `${server}/api/v2/comments?${params.toString()}`;
        }
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        return data.data || [];
      } catch (error) {
        return [];
      }
    }
    
    // pagecomments - comments API
    createDanmakuElement(comment) {
      const danmaku = document.createElement('div');
      danmaku.className = 'danmaku-item';
      danmaku.style.opacity = this.opacity;
      
      // Createdanmaku
      if (this.colorful) {
        const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        danmaku.style.setProperty('--danmaku-color', randomColor);
        danmaku.classList.add('danmaku-colorful');
      }
      
      // danmaku
      const getAvatar = (c) => {
        if (c.avatar_url?.trim()) return c.avatar_url;
        if (c.avatar?.trim()) return c.avatar;
        if (c.email_encrypted?.trim()) {
          return `https://weavatar.com/avatar/${c.email_encrypted}?d=mp&s=80`;
        }
        return 'https://cravatar.cn/avatar/default?s=80';
      };
      
      // Get (sidebarcomments)
      if (this.showAvatar) {
        const avatar = document.createElement('img');
        avatar.className = 'danmaku-avatar';
        avatar.src = getAvatar(comment);
        avatar.alt = comment.nick || 'Anonymous';
        avatar.onerror = () => {
          avatar.src = 'https://cravatar.cn/avatar/default?s=80';
        };
        danmaku.appendChild(avatar);
      }
      
      // weavatar.com/avatar/${c.email_encrypted}?d=mp&s=80`;
      const content = document.createElement('div');
      content.className = 'danmaku-content';
      
      // cravatar.cn/avatar/default?s=80';
      const author = document.createElement('div');
      author.className = 'danmaku-author';
      
      const authorName = document.createElement('span');
      authorName.className = 'danmaku-author-name';
      authorName.textContent = comment.nick || 'Anonymous';
      author.appendChild(authorName);
      
      // Source comment translated from the original theme
      if (this.showTime) {
        const time = document.createElement('span');
        time.className = 'danmaku-time';
        const timeStr = comment.date || comment.created_at;
        time.textContent = this.formatTime(timeStr);
        author.appendChild(time);
      }
      
      content.appendChild(author);
      
      // cravatar.cn/avatar/default?s=80';
      const text = document.createElement('div');
      text.className = 'danmaku-text';
      
      // content
      let textContent = this.stripHtml(comment.content || '');
      
      // Source comment translated from the original theme
      if (!textContent || textContent.trim().length === 0) {
        return null; // ( date , sidebarcomments)
      }
      
      // comments
      if (textContent.length > 100) {
        textContent = textContent.substring(0, 100) + '...';
      }
      
      text.textContent = textContent;
      content.appendChild(text);
      
      danmaku.appendChild(content);
      
      // content (HTML)
      if (this.config.scope === 'all' && comment.page_title) {
        const page = document.createElement('span');
        page.className = 'danmaku-page';
        page.textContent = comment.page_title;
        danmaku.appendChild(page);
      }
      
      // , Returnnull (comments)
      danmaku.style.cursor = 'pointer';
      danmaku.addEventListener('click', () => {
        this.jumpToComment(comment);
      });
      
      // commentsshow
      danmaku.addEventListener('mouseenter', () => {
        danmaku.classList.add('paused');
      });
      
      danmaku.addEventListener('mouseleave', () => {
        danmaku.classList.remove('paused');
      });
      
      return danmaku;
    }
    
    // (danmaku)
    addDanmaku(comment) {
      // page (danmaku, page_title)
      if (comment.id && this.displayedComments.has(comment.id)) {
        // comments
        const alreadyOnScreen = this.danmakuItems.some(item => 
          item.comment && item.comment.id === comment.id
        );
        if (alreadyOnScreen) {
          return;
        }
      }
      
      const danmaku = this.createDanmakuElement(comment);
      
      // hover
      if (!danmaku) {
        return;
      }
      
      // Adddanmaku
      const position = this.getYPosition();
      let y, trackIndex = null, isFallback = false;
      
      if (this.randomPosition) {
        // Add: commentsIDshow,
        if (typeof position === 'object' && position.fallback) {
          // Check (animation)
          y = position.y;
          trackIndex = position.trackIndex;
          isFallback = true;
        } else {
          // comments,
          y = position;
        }
      } else {
        // GetYposition
        y = position.y;
        trackIndex = position.trackIndex;
        // randomposition
        this.tracks[trackIndex].occupied = true;
      }
      
      // Source comment translated from the original theme
      danmaku.style.top = `${y}px`;
      danmaku.style.left = `${window.innerWidth}px`;
      
      this.container.appendChild(danmaku);
      
      // randomposition
      const width = danmaku.offsetWidth;
      const duration = (window.innerWidth + width) / (this.speed * 50); // : position
      
      // Source comment translated from the original theme
      const danmakuInfo = {
        y: y,
        speed: this.speed,
        startTime: Date.now(),
        width: width
      };
      this.activeDanmakus.push(danmakuInfo);
      
      // Setposition
      const animation = danmaku.animate([
        { transform: 'translateX(0)' },
        { transform: `translateX(-${window.innerWidth + width}px)` }
      ], {
        duration: duration * 1000,
        easing: 'linear',
        fill: 'forwards'
      });
      
      // Calculatewidth
      animation.onfinish = () => {
        danmaku.remove();
        
        // Source comment translated from the original theme
        if ((!this.randomPosition || isFallback) && trackIndex !== null) {
          this.tracks[trackIndex].occupied = false;
          this.tracks[trackIndex].lastDanmakuTime = Date.now();
        }
        
        // danmakulist ()
        const activeIndex = this.activeDanmakus.indexOf(danmakuInfo);
        if (activeIndex > -1) {
          this.activeDanmakus.splice(activeIndex, 1);
        }
        
        const index = this.danmakuItems.findIndex(item => item.element === danmaku);
        if (index > -1) {
          this.danmakuItems.splice(index, 1);
        }
        
        // animation
        if (this.loop && comment.id) {
          this.displayedComments.delete(comment.id);
        }
      };
      
      this.danmakuItems.push({
        element: danmaku,
        animation: animation,
        comment: comment
      });
      
      // animationRemove
      if (comment.id) {
        this.displayedComments.add(comment.id);
      }
    }
    
    // Source comment translated from the original theme
    async start() {
      if (this.isActive) return;
      
      // danmakulistRemove
      if (this.updateTimer) {
        clearInterval(this.updateTimer);
        this.updateTimer = null;
      }
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
      
      // enabledanmaku, showlistRemovecommentsID, show
      this.danmakuItems.forEach(item => {
        if (item.animation) {
          item.animation.cancel();
        }
        if (item.element) {
          item.element.remove();
        }
      });
      this.danmakuItems = [];
      this.activeDanmakus = [];
      this.displayedComments.clear();
      this.allComments = [];
      
      // commentsshow
      this.initTracks();
      
      this.isActive = true;
      this.container.style.display = 'block';
      
      // danmaku
      setTimeout(() => {
        this.container.classList.add('active');
      }, 10);
      
      // : Clean upstate
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Clean updanmaku
      await this.updateComments();
      
      // Source comment translated from the original theme
      this.updateTimer = setInterval(() => {
        if (this.isActive) {
          this.updateComments();
        }
      }, this.updateInterval);
      
      // Source comment translated from the original theme
      if (this.loop) {
        this.loopTimer = setInterval(() => {
          if (this.isActive && this.danmakuItems.length < this.maxCount / 2) {
            this.updateComments();
          }
        }, 5000);
      }
    }
    
    // Getcomments, DOM
    stop() {
      if (!this.isActive) return;
      
      this.isActive = false;
      this.container.classList.remove('active');
      
      // Getshowcomments
      if (this.updateTimer) {
        clearInterval(this.updateTimer);
        this.updateTimer = null;
      }
      
      // Update (Getcomments)
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
      
      // enable, 5Check, danmaku
      setTimeout(() => {
        this.container.style.display = 'none';
        
        // danmaku
        this.danmakuItems.forEach(item => {
          if (item.animation) {
            item.animation.cancel();
          }
          if (item.element) {
            item.element.remove();
          }
        });
        this.danmakuItems = [];
        
        // Source comment translated from the original theme
        this.tracks.forEach(track => {
          track.occupied = false;
          track.lastDanmakuTime = 0;
        });
      }, 300);
    }
    
    // Source comment translated from the original theme
    async updateComments() {
      // hide
      if (this._isUpdating) {
        return;
      }
      
      this._isUpdating = true;
      
      try {
        const newComments = await this.fetchComments();
        
        // danmaku
        if (newComments.length > 0) {
          // Source comment translated from the original theme
          const existingIds = new Set(this.allComments.map(c => c.id));
          const uniqueNewComments = newComments.filter(c => c.id && !existingIds.has(c.id));
          this.allComments = [...this.allComments, ...uniqueNewComments];
        }
        
        // Updatecomments (danmaku)
        if (this.allComments.length === 0) {
          return;
        }
        
        // Update, Update
        if (this.loop) {
          // GetUpdate, Updatecomments
          if (this.displayedComments.size >= this.allComments.length) {
            this.displayedComments.clear();
          }
          
          // commentscomments ()
          const unshownComments = this.allComments.filter(c => c.id && !this.displayedComments.has(c.id));
          
          // comments, Return
          const currentCount = this.danmakuItems.length;
          const remaining = this.maxCount - currentCount;
          
          if (remaining > 0 && unshownComments.length > 0) {
            // Source comment translated from the original theme
            const toAdd = unshownComments.slice(0, Math.min(remaining, unshownComments.length));
            
            // commentsshow, show
            toAdd.forEach((comment, index) => {
              setTimeout(() => {
                if (this.isActive && this.danmakuItems.length < this.maxCount) {
                  // Getshowcomments
                  if (!this.displayedComments.has(comment.id)) {
                    this.addDanmaku(comment);
                  }
                }
              }, index * 500);
            });
          }
        } else {
          // CalculateAdd (Add)
          const fresh = this.allComments.filter(c => c.id && !this.displayedComments.has(c.id));
          
          // currentdanmaku, Add
          const currentCount = this.danmakuItems.length;
          const remaining = this.maxCount - currentCount;
          
          if (remaining > 0 && fresh.length > 0) {
            const toAdd = fresh.slice(0, Math.min(remaining, fresh.length));
            
            // Adddanmaku (Add, )
            toAdd.forEach((comment, index) => {
              setTimeout(() => {
                if (this.isActive && this.danmakuItems.length < this.maxCount) {
                  // Checkshow ()
                  if (!this.displayedComments.has(comment.id)) {
                    this.addDanmaku(comment);
                  }
                }
              }, index * 500);
            });
          }
        }
      } finally {
        // : showshowcomments
        setTimeout(() => {
          this._isUpdating = false;
        }, 1000);
      }
    }
    
    // CalculateAdd
    jumpToComment(comment) {
      // Addcomments (Add, )
      const pageUrl = comment.page_url || comment.page_key || '';
      const commentId = comment.id || '';
      
      if (!pageUrl) {
        return;
      }
      
      try {
        // Checkshow ()
        const origin = location.origin;
        const url = new URL(pageUrl, origin);
        let targetUrl = url.href;
        
        if (url.origin === origin) {
          targetUrl = url.pathname + url.search + url.hash;
        }
        
        // Update,
        if (commentId) {
          targetUrl += (targetUrl.includes('#') ? '' : '#') + `atk-comment-${commentId}`;
        }
        
        // comments
        const currentPath = window.location.pathname;
        if (url.pathname === currentPath) {
          // page_url (sidebarcomments)
          const commentElement = document.getElementById(`atk-comment-${commentId}`);
          if (commentElement) {
            commentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } else {
            // ()
            const commentSection = document.querySelector('.artalk');
            if (commentSection) {
              commentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        } else {
          // AddcommentsID
          window.location.href = targetUrl;
        }
      } catch (error) {
        // currentpage
        window.location.href = pageUrl;
      }
    }
    
    // currentpage, comments
    stripHtml(html) {
      if (!html) return '';
      
      // comments, comments
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      
      // page,
      const removeSelectors = [
        'img', 
        'picture', 
        'atok-emoticon',  // : URL
        'emoji',
        'svg',
        'iframe',
        'video'
      ];
      
      removeSelectors.forEach(selector => {
        const elements = tmp.querySelectorAll(selector);
        elements.forEach(el => el.remove());
      });
      
      // : HTMLtags
      let text = tmp.textContent || tmp.innerText || '';
      
      // CreateHTML
      text = text.replace(/\s+/g, ' ').trim();
      
      return text;
    }
    
    // Remove <img>, <picture>, <atok-emoticon> tags (Artalk)
    formatTime(timestamp) {
      const now = new Date();
      const date = new Date(timestamp);
      const diff = Math.floor((now - date) / 1000);
      
      if (diff < 60) return 'just now';
      if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
      if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
      if (diff < 2592000) return `${Math.floor(diff / 86400)} days ago`;
      
      return date.toLocaleDateString(document.documentElement.lang || 'en-US', { month: '2-digit', day: '2-digit' });
    }
  }
  
  // Artalktags
  function initDanmaku() {
    const danmakuBtn = document.getElementById('danmaku-mode');
    const danmakuContainer = document.getElementById('danmaku-container');
    
    if (!danmakuBtn || !danmakuContainer) {
      return;
    }
    
    // Get
    const config = window.siteConfig?.danmaku || {};
    
    // Remove
    if (config.enable === false) {
      danmakuBtn.style.display = 'none';
      return;
    }
    
    // :
    if (danmakuBtn._danmakuInitialized) {
      // Initializedanmaku (PJAX, Initialize)
      if (danmakuBtn._danmakuClickHandler) {
        danmakuBtn.removeEventListener('click', danmakuBtn._danmakuClickHandler);
      }
      
      // Read settings
      if (danmakuBtn._danmakuInstance && danmakuBtn._danmakuInstance.isActive) {
        danmakuBtn._danmakuInstance.stop();
      }
      
      // settingsdisable, hidebutton
      if (danmakuBtn._danmakuResizeHandler) {
        window.removeEventListener('resize', danmakuBtn._danmakuResizeHandler);
      }
    }
    
    // Initialize: Initialize, Clean up
    let danmakuInstance = null;
    let isActive = false;
    
    // RemoveListen for
    const clickHandler = async () => {
      if (!isActive) {
        // danmaku
        // Clean upresizeListen for
        if (danmakuInstance && danmakuInstance.isActive) {
          danmakuInstance.stop();
          // Createdanmaku
          await new Promise(resolve => setTimeout(resolve, 400));
        }
        
        // danmaku (, Remove)
        if (danmakuInstance) {
          // danmaku
          if (danmakuInstance.updateTimer) {
            clearInterval(danmakuInstance.updateTimer);
            danmakuInstance.updateTimer = null;
          }
          if (danmakuInstance.loopTimer) {
            clearInterval(danmakuInstance.loopTimer);
            danmakuInstance.loopTimer = null;
          }
          // , Clean up
          if (danmakuInstance.danmakuItems) {
            danmakuInstance.danmakuItems.forEach(item => {
              if (item.animation) {
                item.animation.cancel();
              }
              if (item.element) {
                item.element.remove();
              }
            });
          }
        }
        
        // , animationClean up
        danmakuInstance = new CommentDanmaku(danmakuContainer);
        danmakuBtn._danmakuInstance = danmakuInstance;
        
        await danmakuInstance.start();
        isActive = true;
        danmakuBtn.classList.add('active');
      } else {
        // Create (Create, state)
        if (danmakuInstance) {
          danmakuInstance.stop();
        }
        isActive = false;
        danmakuBtn.classList.remove('active');
      }
    };
    
    // Clean up
    danmakuBtn._danmakuClickHandler = clickHandler;
    danmakuBtn.addEventListener('click', clickHandler);
    
    // Clean updanmaku
    let resizeTimer;
    const resizeHandler = () => {
      if (danmakuInstance) {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          danmakuInstance.initTracks();
        }, 300);
      }
    };
    
    danmakuBtn._danmakuResizeHandler = resizeHandler;
    window.addEventListener('resize', resizeHandler);
    
    // Create
    danmakuBtn._danmakuInitialized = true;
  }
  
  // danmaku
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDanmaku);
  } else {
    initDanmaku();
  }
  
  // Savehandler, Remove
  window.initDanmaku = initDanmaku;
})();
