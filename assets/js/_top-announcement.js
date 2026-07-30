// top announcement bar
(function() {
  'use strict';
  
  const announcementEl = document.getElementById('top-announcement');
  if (!announcementEl) return;
  
  const mode = announcementEl.getAttribute('data-mode');
  
  // carousel
  if (mode === 'shuoshuo') {
    initShuoshuoCarousel();
  }
  
  function initShuoshuoCarousel() {
    const carouselTrack = document.getElementById('announcement-carousel-track');
    const indicators = document.getElementById('announcement-carousel-indicators');
    if (!carouselTrack || !indicators) return;
    
    // settingsGet (settings)
    const config = window.siteConfig?.topAnnouncement || {};
    const apiUrl = config.shuoshuo?.apiUrl || '';
    const count = Math.min(Math.max(config.shuoshuo?.count || 3, 1), 5); // 1-5
    const interval = config.shuoshuo?.interval || 5000;
    const transitionDuration = Math.max(Math.min(config.shuoshuo?.transitionDuration || 500, 2000), 0); // 0-2000ms
    const showAvatar = config.shuoshuo?.showAvatar !== false;
    const showTime = config.shuoshuo?.showTime !== false;
    const cacheDuration = config.shuoshuo?.cacheDuration || 1800000;
    const clickable = config.shuoshuo?.clickable !== false; // default
    const shuoshuoPageUrl = config.shuoshuo?.shuoshuoPageUrl || '/shuoshuo/';
    
    // InitializeSet
    carouselTrack.style.transition = `transform ${transitionDuration}ms ease`;
    
    let currentIndex = 0;
    let talks = [];
    let carouselTimer = null;
    
    // Source comment translated from the original theme
    function formatTime(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      const now = new Date();
      const diff = now - date;
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(diff / 3600000);
      const days = Math.floor(diff / 86400000);
      
      if (minutes < 1) return 'just now';
      if (minutes < 60) return `${minutes} minutes ago`;
      if (hours < 24) return `${hours} hours ago`;
      if (days < 7) return `${days} days ago`;
      
      return date.toLocaleDateString(document.documentElement.lang || 'en-US', { month: 'short', day: 'numeric' });
    }
    
    // content (, show)
    function formatContent(content) {
      if (!content) return '';
      // RemoveMarkdownlink,
      return content
        .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
        .replace(/\n/g, ' ')
        .trim();
    }
    
    // Rendercarousel
    function renderCarouselItems() {
      if (talks.length === 0) {
        carouselTrack.innerHTML = '<div class="announcement-carousel-item"><div class="announcement-carousel-item-content"><div class="announcement-carousel-item-text">暂无说说</div></div></div>';
        return;
      }
      
      const itemsToShow = talks.slice(0, count);
      carouselTrack.innerHTML = itemsToShow.map((talk, index) => {
        const content = formatContent(talk.content);
        const avatar = talk.user?.avatarUrl || '';
        const time = showTime ? formatTime(talk.createdAt) : '';
        const talkId = talk.id || '';
        const clickableClass = clickable ? 'announcement-carousel-item-clickable' : '';
        const clickableAttr = clickable && talkId ? `data-talk-id="${talkId}"` : '';
        
        return `
          <div class="announcement-carousel-item ${clickableClass}" data-index="${index}" ${clickableAttr}>
            <div class="announcement-carousel-item-content">
              ${showAvatar && avatar ? `<img src="${avatar}" alt="avatar" class="announcement-carousel-item-avatar" onerror="this.style.display='none'">` : ''}
              <div class="announcement-carousel-item-text">${content || 'No content'}</div>
              ${time ? `<div class="announcement-carousel-item-time">${time}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');
      
      // Source comment translated from the original theme
      if (clickable) {
        carouselTrack.querySelectorAll('.announcement-carousel-item-clickable').forEach((item) => {
          const talkId = item.getAttribute('data-talk-id');
          if (talkId) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', (e) => {
              // , carousel
              e.stopPropagation();
              // page, IDURL
              const targetUrl = `${shuoshuoPageUrl}?id=${talkId}`;
              // , URL
              window.location.href = targetUrl;
            });
          }
        });
      }
      
      // Render
      indicators.innerHTML = itemsToShow.map((_, index) => 
        `<div class="announcement-carousel-indicator ${index === 0 ? 'active' : ''}" data-index="${index}"></div>`
      ).join('');
      
      // Click event
      indicators.querySelectorAll('.announcement-carousel-indicator').forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
          goToSlide(index);
        });
      });
    }
    
    // Source comment translated from the original theme
    function goToSlide(index) {
      if (talks.length === 0) return;
      const itemsToShow = Math.min(talks.length, count);
      if (index < 0 || index >= itemsToShow) return;
      
      currentIndex = index;
      const translateX = -currentIndex * 100;
      // Set
      carouselTrack.style.transition = `transform ${transitionDuration}ms ease`;
      carouselTrack.style.transform = `translateX(${translateX}%)`;
      
      // Update
      indicators.querySelectorAll('.announcement-carousel-indicator').forEach((ind, i) => {
        ind.classList.toggle('active', i === currentIndex);
      });
    }
    
    // Source comment translated from the original theme
    function nextSlide() {
      const itemsToShow = Math.min(talks.length, count);
      if (itemsToShow === 0) return;
      const nextIndex = (currentIndex + 1) % itemsToShow;
      goToSlide(nextIndex);
    }
    
    // carousel
    function startCarousel() {
      if (carouselTimer) clearInterval(carouselTimer);
      if (talks.length <= 1) return;
      
      carouselTimer = setInterval(() => {
        nextSlide();
      }, interval);
    }
    
    // carousel
    function stopCarousel() {
      if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
      }
    }
    
    // hovercarousel
    announcementEl.addEventListener('mouseenter', stopCarousel);
    announcementEl.addEventListener('mouseleave', () => {
      if (talks.length > 1) startCarousel();
    });
    
    // Getdata
    function fetchTalks() {
      const cacheKey = 'topAnnouncementTalksCache';
      const cacheTimeKey = 'topAnnouncementTalksCacheTime';
      
      // Check
      const cachedData = localStorage.getItem(cacheKey);
      const cachedTime = localStorage.getItem(cacheTimeKey);
      const currentTime = Date.now();
      
      if (cachedData && cachedTime && (currentTime - parseInt(cachedTime) < cacheDuration)) {
        try {
          talks = JSON.parse(cachedData);
          renderCarouselItems();
          startCarousel();
          return;
        } catch (e) {
          console.error('Failed to parse cached talks:', e);
        }
      }
      
      // APIGet
      fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          size: count
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.code === 0 && data.data && Array.isArray(data.data.list)) {
          talks = data.data.list.slice(0, count);
          localStorage.setItem(cacheKey, JSON.stringify(talks));
          localStorage.setItem(cacheTimeKey, currentTime.toString());
          renderCarouselItems();
          startCarousel();
        } else {
          console.warn('Invalid API response:', data);
          talks = [];
          renderCarouselItems();
        }
      })
      .catch(error => {
        console.error('Error fetching talks:', error);
        talks = [];
        renderCarouselItems();
      });
    }
    
    // Initialize
    fetchTalks();
    
    // , PJAX
    window.initTopAnnouncement = function() {
      fetchTalks();
    };
  }
})();

