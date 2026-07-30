// background
document.addEventListener('DOMContentLoaded', function() {
    // Initializebackground
    initBackground();
    
    // Listen for
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'data-theme') {
                updateBackgroundForTheme();
            }
        });
    });
    
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
});

// Initializebackground
function initBackground() {
    const body = document.body;
    const siteBackgroundEnabled = getConfig('siteBackgroundEnabled') === 'true'; // Source comment translated from the original theme
    const homeCoverEnabled = getConfig('homeCoverEnabled') === 'true'; // Source comment translated from the original theme
    const effectMode = getConfig('effectMode') || 'glass';
    
    // Addbackground
    if (siteBackgroundEnabled) {
        const siteBackground = document.createElement('div');
        siteBackground.className = 'site-background';
        siteBackground.id = 'site-background';
        body.appendChild(siteBackground);
        
        // settings
        applyBackgroundConfig();
    }
    
    // Add
    if (homeCoverEnabled && isHomePage()) {
        body.classList.add('home-cover-enabled');
    } else {
        body.classList.add('home-cover-disabled');
    }
    
    // Addbackground
    if (siteBackgroundEnabled) {
        body.classList.add('background-enabled');
    } else {
        body.classList.add('background-disabled');
    }
    
    // background
    applyEffectMode(effectMode);
}

// backgroundsettings
function applyBackgroundConfig() {
    const siteBackground = document.getElementById('site-background');
    if (!siteBackground) return;
    
    const config = getBackgroundConfig();
    
    // SetCSS
    document.documentElement.style.setProperty('--home-cover-image', `url('${config.homeCover.image}')`);
    document.documentElement.style.setProperty('--site-background-image', `url('${config.site.image}')`);
    document.documentElement.style.setProperty('--background-blur', `${config.site.blur}px`);
    document.documentElement.style.setProperty('--background-brightness', `${config.site.brightness}%`);
    document.documentElement.style.setProperty('--background-opacity', `${config.site.opacity / 100}`);
}

// Getbackgroundsettings
function getBackgroundConfig() {
    return {
        site: {
            enable: getConfig('siteBackgroundEnabled'),
            image: getConfig('siteBackgroundImage') || 'https://images.unsplash.com/photo-1497366216548-37526070297c',
            blur: parseInt(getConfig('siteBackgroundBlur')) || 0,
            brightness: parseInt(getConfig('siteBackgroundBrightness')) || 100,
            opacity: parseInt(getConfig('siteBackgroundOpacity')) || 80
        },
        homeCover: {
            enable: getConfig('homeCoverEnabled'),
            image: getConfig('homeCoverImage') || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            title: getConfig('homeCoverTitle') || document.title,
            subtitle: getConfig('homeCoverSubtitle') || ''
        },
        effectMode: getConfig('effectMode') || 'glass'
    };
}

// images.unsplash.com/photo-1497366216548-37526070297c',
function getConfig(key) {
    const config = window.siteConfig || {};
    return config[key];
}

// images.unsplash.com/photo-1506744038136-46273834b3fb',
function isHomePage() {
    return window.location.pathname === '/' || window.location.pathname === '/index.html';
}

// Read settings
function updateBackgroundForTheme() {
    const theme = document.documentElement.getAttribute('data-theme');
    const siteBackground = document.getElementById('site-background');
    
    if (siteBackground) {
        if (theme === 'dark') {
            siteBackground.style.filter = 'brightness(0.8)';
        } else {
            siteBackground.style.filter = 'brightness(1)';
        }
    }
}

// Check
function applyEffectMode(effectMode) {
    const siteWrap = document.querySelector('.site-wrap');
    if (!siteWrap) return;
    
    // Updatebackground
    siteWrap.classList.remove('effect-transparent', 'effect-glass', 'effect-translucent', 'effect-solid');
    
    // background
    siteWrap.classList.add(`effect-${effectMode}`);
    
    // Remove
    if (effectMode === 'solid') {
        const solidColor = getConfig('solidColor') || '#4fc3f7';
        siteWrap.style.backgroundColor = solidColor;
    } else {
        siteWrap.style.backgroundColor = '';
    }
}

// Addcurrent
window.backgroundManager = {
    // , customcolor
    toggleSiteBackground: function(enable) {
        const body = document.body;
        const siteBackground = document.getElementById('site-background');
        
        if (enable) {
            if (!siteBackground) {
                initBackground();
            }
            body.classList.remove('background-disabled');
            body.classList.add('background-enabled');
        } else {
            if (siteBackground) {
                siteBackground.remove();
            }
            body.classList.remove('background-enabled');
            body.classList.add('background-disabled');
        }
    },
    
    // background ()
    toggleHomeCover: function(enable) {
        const body = document.body;
        
        if (enable) {
            body.classList.remove('home-cover-disabled');
            body.classList.add('home-cover-enabled');
        } else {
            body.classList.remove('home-cover-enabled');
            body.classList.add('home-cover-disabled');
        }
    },
    
    // background
    updateBackgroundConfig: function(config) {
        applyBackgroundConfig();
    },
    
    // Source comment translated from the original theme
    switchEffectMode: function(mode) {
        applyEffectMode(mode);
    }
};