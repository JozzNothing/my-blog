// image
let articleImages = [];
let currentImageIndex = 0;

// Source comment translated from the original theme
function openFullscreen(index) {
    currentImageIndex = index;
    const img = articleImages[currentImageIndex];
    
    const fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
    const fullscreenImg = fullscreenOverlay.querySelector('img');
    const fullscreenInfo = fullscreenOverlay.querySelector('.img-fullscreen-info');
    const counter = fullscreenOverlay.querySelector('.img-fullscreen-counter');
    
    fullscreenImg.src = img.src;
    fullscreenImg.alt = img.alt;
    
    // Setimage
    if (img.alt) {
        fullscreenInfo.textContent = img.alt;
        fullscreenInfo.style.display = 'block';
    } else {
        fullscreenInfo.style.display = 'none';
    }
    
    // Set (show)
    if (articleImages.length > 1) {
        counter.textContent = `${currentImageIndex + 1} / ${articleImages.length}`;
        counter.style.display = 'block';
        
        // showbutton
        fullscreenOverlay.querySelector('.img-fullscreen-prev').style.display = 'flex';
        fullscreenOverlay.querySelector('.img-fullscreen-next').style.display = 'flex';
    } else {
        counter.style.display = 'none';
        fullscreenOverlay.querySelector('.img-fullscreen-prev').style.display = 'none';
        fullscreenOverlay.querySelector('.img-fullscreen-next').style.display = 'none';
    }
    
    fullscreenOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // background
}

// Source comment translated from the original theme
function closeFullscreen() {
    const fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
    fullscreenOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// image
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + articleImages.length) % articleImages.length;
    openFullscreen(currentImageIndex);
}

// image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % articleImages.length;
    openFullscreen(currentImageIndex);
}

function initImageViewer() {
    // CheckCreatecontainer
    let fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
    
    if (!fullscreenOverlay) {
        // Createcontainer
        fullscreenOverlay = document.createElement('div');
        fullscreenOverlay.className = 'img-fullscreen-overlay';
        fullscreenOverlay.innerHTML = `
            <div class="img-fullscreen-container">
                <button class="img-fullscreen-close">&times;</button>
                <div class="img-fullscreen-counter"></div>
                <button class="img-fullscreen-nav img-fullscreen-prev">&lsaquo;</button>
                <img src="" alt="">
                <button class="img-fullscreen-nav img-fullscreen-next">&rsaquo;</button>
                <div class="img-fullscreen-info"></div>
            </div>
        `;
        document.body.appendChild(fullscreenOverlay);
        
        // container ()
        fullscreenOverlay.addEventListener('click', function(e) {
            if (e.target === fullscreenOverlay) {
                closeFullscreen();
            }
        });

        fullscreenOverlay.querySelector('.img-fullscreen-close').addEventListener('click', closeFullscreen);
        fullscreenOverlay.querySelector('.img-fullscreen-prev').addEventListener('click', prevImage);
        fullscreenOverlay.querySelector('.img-fullscreen-next').addEventListener('click', nextImage);
    }

    // Getpostimage
    articleImages = Array.from(document.querySelectorAll('article.post .post-content img'));
    let clickTimer = null;

    // image
    articleImages.forEach((img, index) => {
        // once, Listen for
        // RemoveListen for
        const newClickHandler = function(e) {
            if (!this._clickTimer) {
                // , Set
                this._clickTimer = setTimeout(() => {
                    this._clickTimer = null;
                }, 300);
            } else {
                // ,
                clearTimeout(this._clickTimer);
                this._clickTimer = null;
                openFullscreen(index);
                e.preventDefault();
            }
        };
        
        // RemoveListen for ()
        if (img._imageClickHandler) {
            img.removeEventListener('click', img._imageClickHandler);
        }
        img._imageClickHandler = newClickHandler;
        img.addEventListener('click', newClickHandler);

        // Add (hover)
        if (!img._hoverHandlerBound) {
            img.addEventListener('mouseenter', function() {
                if (!this.dataset.hintShown) {
                    this.classList.add('double-click-hint');
                    setTimeout(() => {
                        this.classList.remove('double-click-hint');
                    }, 300);
                    this.dataset.hintShown = 'true';
                }
            });
            img._hoverHandlerBound = true;
        }
    });

}

// (, )
if (!window._imageViewerKeyboardBound) {
    document.addEventListener('keydown', function(e) {
        const fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
        if (!fullscreenOverlay || !fullscreenOverlay.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeFullscreen();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
            case 'ArrowRight':
                nextImage();
                break;
        }
    });
    window._imageViewerKeyboardBound = true;
}

// (, )
if (!window._imageViewerTouchBound) {
    let touchStartX = 0;
    document.body.addEventListener('touchstart', function(e) {
        const fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
        if (!fullscreenOverlay || !fullscreenOverlay.classList.contains('active')) return;
        touchStartX = e.changedTouches[0].screenX;
    });

    document.body.addEventListener('touchend', function(e) {
        const fullscreenOverlay = document.querySelector('.img-fullscreen-overlay');
        if (!fullscreenOverlay || !fullscreenOverlay.classList.contains('active')) return;
        
        const touchEndX = e.changedTouches[0].screenX;
        const diffX = touchEndX - touchStartX;
        
        if (Math.abs(diffX) > 50) { // Source comment translated from the original theme
            if (diffX > 0) {
                prevImage();
            } else {
                nextImage();
            }
        }
    });
    window._imageViewerTouchBound = true;
}

// loadInitialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageViewer);
} else {
    initImageViewer();
}

// PJAX
window.initImageViewer = initImageViewer;