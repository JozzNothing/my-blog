// - Butterfly
function initHomeBigImageGlobal() {
    // Initialize
    initHomeBigImage();
}

// Initialize after the page finishes loading
document.addEventListener('DOMContentLoaded', initHomeBigImageGlobal);

// , pjax
window.initHomeBigImage = initHomeBigImageGlobal;

// Initialize
function initHomeBigImage() {
    const enabled = getConfig('homeBigImageEnabled') === 'true';
    const mode = getConfig('homeBigImageMode') || 'mode1';
    
    clearHomeBigImageGlobalHandlers();

    if (!enabled) return;
    
    // SetCSS
    setHomeBigImageCSSVariables();
    
    if (mode === 'mode1') {
        initMode1();
    } else if (mode === 'mode2') {
        initMode2();
    }
}

function bindHomeBigImageGlobalHandler(key, target, eventName, handler, options) {
    if (window[key]) {
        target.removeEventListener(eventName, window[key]);
    }

    window[key] = handler;
    target.addEventListener(eventName, handler, options);
}

function clearHomeBigImageGlobalHandlers() {
    const handlers = [
        ['__homeBigImageMode1KeyHandler', document, 'keydown'],
        ['__homeBigImageMode2KeyHandler', document, 'keydown'],
        ['__homeBigImageMode2WheelHandler', window, 'wheel']
    ];

    handlers.forEach(([key, target, eventName]) => {
        if (window[key]) {
            target.removeEventListener(eventName, window[key]);
            window[key] = null;
        }
    });
}

function isHomeBigImageAdvanceKey(event) {
    return event.code === 'Space' ||
           event.key === ' ' ||
           event.key === 'Spacebar' ||
           event.key === 'Enter';
}

function shouldIgnoreHomeBigImageShortcut(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return true;
    }

    const target = event.target;
    if (!target || !target.closest) {
        return false;
    }

    return Boolean(target.closest('input, textarea, select, button, a, [contenteditable="true"]'));
}

// SetCSS
function setHomeBigImageCSSVariables() {
    const mode1BackgroundImage = getConfig('homeBigImageMode1BackgroundImage');
    const overlayOpacity = getConfig('homeBigImageMode2OverlayOpacity') || '0.3';
    const siteBackgroundImage = getConfig('siteBackgroundImage');
    const siteBackgroundEnabled = getConfig('siteBackgroundEnabled') === 'true'; // Checkbackgroundenable
    const siteBackgroundBlur = getConfig('siteBackgroundBlur') || '0';
    const siteBackgroundBrightness = getConfig('siteBackgroundBrightness') || '100';
    const siteBackgroundOpacity = getConfig('siteBackgroundOpacity') || '80';
    const mode2CustomBackgroundImage = getConfig('homeBigImageMode2CustomBackgroundImage');
    
    // Mode1 image
    if (mode1BackgroundImage) {
        document.documentElement.style.setProperty('--home-big-image-mode1-bg', `url('${mode1BackgroundImage}')`);
    }
    
    // Mode2 backgroundsettings:
    // - Setbackground, background, contentbackground (enable)
    // - Setbackground, contentbackground (enable)
    let mode2BackgroundImage = mode2CustomBackgroundImage;
    
    if (mode2BackgroundImage) {
        // Setbackground: background
        document.documentElement.style.setProperty('--mode2-big-image-bg', `url('${mode2BackgroundImage}')`);
        // contentbackground (enablebackground)
        if (siteBackgroundImage && siteBackgroundEnabled) {
            document.documentElement.style.setProperty('--site-background-image', `url('${siteBackgroundImage}')`);
        } else {
            document.documentElement.style.setProperty('--site-background-image', 'none');
        }
    } else if (siteBackgroundImage && siteBackgroundEnabled) {
        // Setbackground, Setbackgroundenable: background
        document.documentElement.style.setProperty('--mode2-big-image-bg', `url('${siteBackgroundImage}')`);
        document.documentElement.style.setProperty('--site-background-image', `url('${siteBackgroundImage}')`);
    } else {
        // Setbackgroundbackgroundenable, defaultbackground
        document.documentElement.style.setProperty('--mode2-big-image-bg', 'none');
        document.documentElement.style.setProperty('--site-background-image', 'none');
    }
    
    // Setbackground
    document.documentElement.style.setProperty('--background-blur', `${siteBackgroundBlur}px`);
    document.documentElement.style.setProperty('--background-brightness', `${siteBackgroundBrightness}%`);
    document.documentElement.style.setProperty('--background-opacity', `${siteBackgroundOpacity / 100}`);
    
    document.documentElement.style.setProperty('--home-big-image-overlay-opacity', overlayOpacity);
    
    // Setanimation
    const cardAnimationSpeed = getConfig('homeBigImageMode1CardAnimationSpeed') || 'normal';
    const speedMap = {
        'slow': '1.2s',
        'normal': '0.8s',
        'fast': '0.4s'
    };
    document.documentElement.style.setProperty('--card-animation-duration', speedMap[cardAnimationSpeed] || '0.8s');
}

// Initialize: (image)
function initMode1() {
    const bigImageSection = document.getElementById('homeBigImageMode1');
    const homeContent = document.getElementById('homeContentMode1');
    
    if (!bigImageSection || !homeContent) return;
    
    // Checkpage (first page)
    const isPaginationPage = window.location.pathname !== '/' && window.location.pathname !== '/index.html';
    
    // Checkcontent (sessionStoragestate)
    const hasSwitched = sessionStorage.getItem('homeBigImageSwitched') === 'true';
    
    let isContentVisible = false;
    const cardAnimationEnabled = getConfig('homeBigImageMode1CardAnimation') === 'true';
    
    // state
    if (isPaginationPage || hasSwitched) {
        // page: showcontent, hide (animation)
        isContentVisible = true;
        
        // disableanimation, Setstate
        bigImageSection.style.transition = 'none';
        homeContent.style.transition = 'none';
        
        bigImageSection.classList.remove('active');
        homeContent.classList.add('active');
        
        // Source comment translated from the original theme
        bigImageSection.offsetHeight;
    } else {
        // : show, hidecontent
        isContentVisible = false;
        bigImageSection.classList.add('active');
        homeContent.classList.remove('active');
        // bodyAddclass, hidecarousel
        document.body.classList.add('home-big-image-active');
    }
    
    // content
    bigImageSection.addEventListener('click', function(e) {
        // , link
        e.preventDefault();
        e.stopPropagation();
        toggleContent();
    });

    bindHomeBigImageGlobalHandler('__homeBigImageMode1KeyHandler', document, 'keydown', function(e) {
        if (isContentVisible || !isHomeBigImageAdvanceKey(e) || shouldIgnoreHomeBigImageShortcut(e)) {
            return;
        }

        e.preventDefault();
        showContent();
    });
    
    // contentshow
    function toggleContent() {
        if (isContentVisible) {
            // show, hidecontent
            showBigImage();
        } else {
            // showcontent, hide
            showContent();
        }
    }
    
    // showcontent
    function showContent() {
        isContentVisible = true;
        
        // hide, showcontent
        bigImageSection.classList.remove('active');
        homeContent.classList.add('active');
        // Removebody class, showcarousel
        document.body.classList.remove('home-big-image-active');
        
        // statesessionStorage ()
        sessionStorage.setItem('homeBigImageSwitched', 'true');
        
        // enableanimation, Add
        if (cardAnimationEnabled) {
            setTimeout(() => {
                animateCardsConvergence();
            }, 100);
        }
    }
    
    // show
    function showBigImage() {
        isContentVisible = false;
        
        // hidecontent, show
        homeContent.classList.remove('active');
        bigImageSection.classList.add('active');
        // bodyAddclass, hidecarousel
        document.body.classList.add('home-big-image-active');
        
        // state
        sessionStorage.removeItem('homeBigImageSwitched');
    }
    
    // animation -
    function animateCardsConvergence() {
        // Get
        const cards = getVisibleCards();
        
        // position ()
        const directions = [
            { x: -200, y: -200, rotate: -15 }, // Source comment translated from the original theme
            { x: 0, y: -250, rotate: 0 },      // Source comment translated from the original theme
            { x: 200, y: -200, rotate: 15 },   // Source comment translated from the original theme
            { x: -250, y: 0, rotate: -20 },    // Source comment translated from the original theme
            { x: 250, y: 0, rotate: 20 },      // Source comment translated from the original theme
            { x: -200, y: 200, rotate: -10 },  // Source comment translated from the original theme
            { x: 0, y: 250, rotate: 0 },       // Source comment translated from the original theme
            { x: 200, y: 200, rotate: 10 }      // Source comment translated from the original theme
        ];
        
        // Get
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        
        cards.forEach((card, index) => {
            // positionstyles
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            card.style.transition = 'none';
            
            // Calculateposition
            const cardRect = card.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            
            // Calculate
            const directionIndex = index % directions.length;
            const direction = directions[directionIndex];
            
            // Calculate (currentposition)
            const targetX = cardCenterX - viewportCenterX;
            const targetY = cardCenterY - viewportCenterY;
            
            // Setposition ()
            const startX = direction.x;
            const startY = direction.y;
            const startRotate = direction.rotate;
            
            // Setposition ()
            card.style.transform = `translate(${startX}px, ${startY}px) rotate(${startRotate}deg) scale(0.8)`;
            
            // animation - currentposition
            setTimeout(() => {
                card.style.transition = 'all var(--card-animation-duration, 0.8s) cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translate(0, 0) rotate(0deg) scale(1)';
            }, index * 80); // 80ms,
        });
    }
    
    // Get
    function getVisibleCards() {
        const allCards = document.querySelectorAll('.home-content-mode1 .post-item, .home-content-mode1 .post-card, .home-content-mode1 .article-card, .home-content-mode1 .card');
        const visibleCards = [];
        
        // Getheight
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        
        allCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            // Check ()
            if (rect.top < viewportHeight && rect.bottom > 0) {
                visibleCards.push(card);
            }
        });
        
        return visibleCards;
    }
}

// Initialize: Butterfly (background)
function initMode2() {
    const bigImageSection = document.getElementById('homeBigImageMode2');
    const homeContent = document.getElementById('homeContentMode2');
    const scrollArrow = document.querySelector('.home-big-image-scroll-arrow');
    
    if (!bigImageSection || !homeContent) return;
    
    // Checkpage (URL)
    const isPaginationPage = window.location.pathname.includes('/page/') || 
                             (window.location.pathname !== '/' && window.location.pathname !== '/index.html');
    
    // Checkcontent (sessionStoragestate)
    const hasSwitched = sessionStorage.getItem('homeBigImageSwitched') === 'true';
    
    // CheckPJAX
    const isPjaxToHome = sessionStorage.getItem('pjaxToHomePage') === 'true';
    
    let isContentShown = false;
    
    // page, showcontent (animation)
    if (isPaginationPage || hasSwitched) {
        isContentShown = true;
        
        // disableanimation, Setstate
        bigImageSection.style.transition = 'none';
        homeContent.style.transition = 'none';
        
        bigImageSection.classList.add('scrolled');
        homeContent.classList.add('visible');
        
        // , transition: none
        bigImageSection.offsetHeight;
        
        // Add home-big-image-active class, carouselshow
        return; // Listen for
    }
    
    // PJAX: showstate, animation
    if (isPjaxToHome) {
        // disableanimation
        bigImageSection.style.transition = 'none';
        homeContent.style.transition = 'none';
        
        // Setstate
        bigImageSection.classList.remove('scrolled');
        homeContent.classList.remove('visible');
        document.body.classList.add('home-big-image-active');
        
        // Source comment translated from the original theme
        bigImageSection.offsetHeight;
        
        // Restoreanimation ()
        requestAnimationFrame(() => {
            bigImageSection.style.transition = '';
            homeContent.style.transition = '';
        });
    } else {
        // : show, contenthide ()
        bigImageSection.classList.remove('scrolled');
        homeContent.classList.remove('visible');
        // bodyAddclass, hidecarousel
        document.body.classList.add('home-big-image-active');
    }
    
    // Click event - showcontent
    if (scrollArrow) {
        scrollArrow.addEventListener('click', function() {
            showContent();
        });
    }

    bigImageSection.addEventListener('click', function(e) {
        if (isContentShown) return;

        e.preventDefault();
        showContent();
    });

    bindHomeBigImageGlobalHandler('__homeBigImageMode2KeyHandler', document, 'keydown', function(e) {
        if (isContentShown || !isHomeBigImageAdvanceKey(e) || shouldIgnoreHomeBigImageShortcut(e)) {
            return;
        }

        e.preventDefault();
        showContent();
    });

    bindHomeBigImageGlobalHandler('__homeBigImageMode2WheelHandler', window, 'wheel', function(e) {
        if (isContentShown || Math.abs(e.deltaY) < 2) {
            return;
        }

        e.preventDefault();
        showContent();
    }, { passive: false });
    
    // Listen for scroll events - showcontent
    let scrollTimer = null;
    window.addEventListener('scroll', function() {
        if (scrollTimer !== null) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function() {
            handleMode2Scroll();
        }, 10);
    });
    
    // Source comment translated from the original theme
    function handleMode2Scroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // showcontent
        if (scrollTop > 20 && !isContentShown) {
            showContent();
        }
    }
    
    // showcontent
    function showContent() {
        if (isContentShown) return;
        
        isContentShown = true;
        
        // hide, showcontent
        bigImageSection.classList.add('scrolled');
        homeContent.classList.add('visible');
        
        // state, show
        sessionStorage.setItem('homeBigImageSwitched', 'true');
        
        // Removebody class, showcarousel
        // transitionanimation (0.8s)
        setTimeout(() => {
            document.body.classList.remove('home-big-image-active');
        }, 800);
        
        // content
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Add
    addMode2Effects();
}

// Add
function addMode2Effects() {
    const content = document.querySelector('.home-big-image-content');
    
    if (content) {
        // Add
        document.addEventListener('mousemove', function(e) {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            
            content.style.transform = `translate(${x * 0.02}px, ${y * 0.02}px)`;
        });
    }
}

// Read settings
function getConfig(key) {
    // window.siteConfigload
    if (typeof window.siteConfig === 'undefined') {
        return null;
    }
    return window.siteConfig[key];
}

// ()
window.homeBigImageManager = {
    // Source comment translated from the original theme
    switchMode: function(mode) {
        const currentMode = getConfig('homeBigImageMode');
        if (currentMode === mode) return;
        
        // Updatesettings
        if (window.siteConfig) {
            window.siteConfig.homeBigImageMode = mode;
        }
        
        // Reinitialize
        initHomeBigImage();
    },
    
    // Updatebackground
    updateBackgroundImage: function(imageUrl) {
        if (window.siteConfig) {
            window.siteConfig.homeBigImageMode1BackgroundImage = imageUrl;
        }
        
        document.documentElement.style.setProperty('--home-big-image-mode1-bg', `url('${imageUrl}')`);
    },
    
    // Updatetitletitle
    updateContent: function(title, subtitle) {
        const titleElements = document.querySelectorAll('.home-big-image-title');
        const subtitleElements = document.querySelectorAll('.home-big-image-subtitle');
        
        titleElements.forEach(el => el.textContent = title);
        subtitleElements.forEach(el => el.textContent = subtitle);
        
        if (window.siteConfig) {
            window.siteConfig.homeBigImageTitle = title;
            window.siteConfig.homeBigImageSubtitle = subtitle;
        }
    },
    
    // enablestate
    toggle: function(enabled) {
        if (window.siteConfig) {
            window.siteConfig.homeBigImageEnabled = enabled.toString();
        }
        
        if (enabled) {
            initHomeBigImage();
        } else {
            // hide
            const mode1Section = document.getElementById('homeBigImageMode1');
            const mode2Section = document.getElementById('homeBigImageMode2');
            
            if (mode1Section) mode1Section.style.display = 'none';
            if (mode2Section) mode2Section.style.display = 'none';
        }
    }
};
