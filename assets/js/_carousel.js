/* * * carousel * /, , */

function initCarousel() {
  const carousel = document.querySelector('.carousel-container');
  if (!carousel) return;
  
  const track = carousel.querySelector('.carousel-track');
  const items = carousel.querySelectorAll('.carousel-item');
  const prevBtn = carousel.querySelector('.carousel-nav-prev');
  const nextBtn = carousel.querySelector('.carousel-nav-next');
  const indicators = carousel.querySelectorAll('.carousel-indicator');
  
  if (!track || items.length === 0) return;
  
  // Read settings
  const autoplay = carousel.dataset.autoplay === 'true';
  const interval = parseInt(carousel.dataset.interval) || 5000;
  const direction = carousel.dataset.direction || 'horizontal';
  
  // heightCSSdata-heightSet, JavaScriptSet
  // pageloadheight
  
  let currentIndex = 0;
  let autoplayTimer = null;
  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  
  // Initialize
  function init() {
    updateCarousel(0, false);
    
    if (autoplay) {
      startAutoplay();
    }
    
    // Bind events
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => goToSlide(index));
    });
    
    // /
    track.addEventListener('mousedown', dragStart);
    track.addEventListener('touchstart', dragStart);
    track.addEventListener('mouseup', dragEnd);
    track.addEventListener('touchend', dragEnd);
    track.addEventListener('mouseleave', dragEnd);
    track.addEventListener('mousemove', drag);
    track.addEventListener('touchmove', drag);
    
    // hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', () => {
      if (autoplay) startAutoplay();
    });
    
    // Source comment translated from the original theme
    document.addEventListener('keydown', handleKeyboard);
  }
  
  // Updatecarousel
  function updateCarousel(index, animated = true) {
    currentIndex = index;
    
    if (!animated) {
      track.style.transition = 'none';
    } else {
      track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    
    if (direction === 'horizontal') {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    } else {
      track.style.transform = `translateY(-${currentIndex * 100}%)`;
    }
    
    // Update
    indicators.forEach((indicator, i) => {
      if (i === currentIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
    
    prevTranslate = -currentIndex * 100;
  }
  
  // show
  function showPrev() {
    const newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    updateCarousel(newIndex);
    resetAutoplay();
  }
  
  // show
  function showNext() {
    const newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    updateCarousel(newIndex);
    resetAutoplay();
  }
  
  // Source comment translated from the original theme
  function goToSlide(index) {
    updateCarousel(index);
    resetAutoplay();
  }
  
  // Source comment translated from the original theme
  function startAutoplay() {
    if (autoplayTimer) return;
    autoplayTimer = setInterval(showNext, interval);
  }
  
  // Source comment translated from the original theme
  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }
  
  // Source comment translated from the original theme
  function resetAutoplay() {
    stopAutoplay();
    if (autoplay) {
      startAutoplay();
    }
  }
  
  // Source comment translated from the original theme
  function dragStart(event) {
    isDragging = true;
    if (direction === 'horizontal') {
      startPos = event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    } else {
      startPos = event.type.includes('mouse') ? event.pageY : event.touches[0].clientY;
    }
    track.style.cursor = 'grabbing';
    stopAutoplay();
  }
  
  // Source comment translated from the original theme
  function drag(event) {
    if (!isDragging) return;
    event.preventDefault();
    
    let currentPosition;
    if (direction === 'horizontal') {
      currentPosition = event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    } else {
      currentPosition = event.type.includes('mouse') ? event.pageY : event.touches[0].clientY;
    }
    
    const diff = currentPosition - startPos;
    
    let percentage;
    if (direction === 'horizontal') {
      percentage = (diff / carousel.offsetWidth) * 100;
    } else {
      percentage = (diff / carousel.offsetHeight) * 100;
    }
    
    currentTranslate = prevTranslate + percentage;
    
    if (direction === 'horizontal') {
      track.style.transform = `translateX(${currentTranslate}%)`;
    } else {
      track.style.transform = `translateY(${currentTranslate}%)`;
    }
  }
  
  // Source comment translated from the original theme
  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    track.style.cursor = 'grab';
    
    const movedBy = currentTranslate - prevTranslate;
    
    // 20%,
    if (movedBy < -20 && currentIndex < items.length - 1) {
      showNext();
    } else if (movedBy > 20 && currentIndex > 0) {
      showPrev();
    } else {
      updateCarousel(currentIndex);
    }
    
    resetAutoplay();
  }
  
  
  // Source comment translated from the original theme
  function handleKeyboard(event) {
    if (!isCarouselInView()) return;
    
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      showPrev();
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      showNext();
    }
  }
  
  // Checkcarousel
  function isCarouselInView() {
    const rect = carousel.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }
  
  // Clean up
  window.cleanupCarousel = function() {
    stopAutoplay();
    document.removeEventListener('keydown', handleKeyboard);
  };
  
  // Initialize
  init();
}

// Initialize, DOMContentLoaded
// carouselHTML, Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCarousel);
} else {
  // DOMload, Initialize
  initCarousel();
}

// Expose to the global scope for PJAX calls
window.initCarousel = initCarousel;

