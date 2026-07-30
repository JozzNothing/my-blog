// ===== gallery =====

(function() {
  'use strict';

  let galleryData = null;
  let currentAlbumIndex = -1;
  let currentPhotoIndex = -1;
  let lightboxOpen = false;

  // Initializegallery
  function initGallery() {
    // Checkgallerypage
    const galleryPage = document.querySelector('.gallery-page');
    if (!galleryPage) {
      return; // gallerypage, Return
    }

    // gallerydata
    const galleryDataEl = document.getElementById('gallery-data');
    if (!galleryDataEl) {
      return;
    }

    try {
      galleryData = JSON.parse(galleryDataEl.textContent);
    } catch (e) {
      console.error('解析相册数据Failed:', e);
      return;
    }

    // Bind events
    bindAlbumCardEvents();
    bindBackButton();
    bindLightboxEvents();
    bindPhotoClickEvents();
  }

  // galleryClick event
  function bindAlbumCardEvents() {
    const albumCards = document.querySelectorAll('.gallery-album-card');
    
    albumCards.forEach((card, index) => {
      card.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const albumIndex = parseInt(this.dataset.albumIndex);
        showAlbumDetail(albumIndex);
      });
    });
  }

  // showgallery
  function showAlbumDetail(albumIndex) {
    if (!galleryData || !galleryData.groups || !galleryData.groups[albumIndex]) {
      return;
    }

    currentAlbumIndex = albumIndex;
    const album = galleryData.groups[albumIndex];

    // Updatetitle
    const titleEl = document.getElementById('gallery-detail-title');
    const descEl = document.getElementById('gallery-detail-desc');
    const countEl = document.getElementById('gallery-detail-count');
    
    if (titleEl) titleEl.textContent = album.name;
    if (descEl) descEl.textContent = album.description;
    if (countEl) countEl.textContent = `${album.photos.length} photos`;

    // hidelist, show
    const albumsView = document.getElementById('gallery-albums-view');
    const detailView = document.getElementById('gallery-detail-view');
    
    if (albumsView) albumsView.style.display = 'none';
    if (detailView) detailView.style.display = 'block';

    // showgrid
    const allPhotoGrids = detailView.querySelectorAll('.gallery-photos-grid');
    
    allPhotoGrids.forEach(grid => {
      grid.style.display = 'none';
    });

    const currentGrid = detailView.querySelector(
      `.gallery-photos-grid[data-album-index="${albumIndex}"]`
    );
    
    if (currentGrid) {
      currentGrid.style.display = 'grid';
    }

    // Source comment translated from the original theme
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Click event
    bindPhotoClickEvents();
  }

  // Returnbutton
  function bindBackButton() {
    const backBtn = document.getElementById('gallery-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', showAlbumsList);
    }
  }

  // showgallerylist
  function showAlbumsList() {
    const albumsView = document.getElementById('gallery-albums-view');
    const detailView = document.getElementById('gallery-detail-view');
    
    albumsView.style.display = 'block';
    detailView.style.display = 'none';

    currentAlbumIndex = -1;

    // Source comment translated from the original theme
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Click event (lightbox)
  function bindPhotoClickEvents() {
    const photoItems = document.querySelectorAll('.gallery-photo-item');
    photoItems.forEach(item => {
      // RemoveListen for ()
      const newItem = item.cloneNode(true);
      item.parentNode.replaceChild(newItem, item);
      
      newItem.addEventListener('click', function() {
        const photoIndex = parseInt(this.dataset.photoIndex);
        openLightbox(photoIndex);
      });
    });
  }

  // Lightbox
  function bindLightboxEvents() {
    const lightbox = document.getElementById('gallery-lightbox');
    const closeBtn = document.querySelector('.gallery-lightbox-close');
    const prevBtn = document.querySelector('.gallery-lightbox-prev');
    const nextBtn = document.querySelector('.gallery-lightbox-next');

    if (!lightbox) return;

    // button
    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    // background
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Source comment translated from the original theme
    if (prevBtn) {
      prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showPrevPhoto();
      });
    }

    // Source comment translated from the original theme
    if (nextBtn) {
      nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showNextPhoto();
      });
    }

    // Source comment translated from the original theme
    document.addEventListener('keydown', handleKeydown);
  }

  // Source comment translated from the original theme
  function handleKeydown(e) {
    if (!lightboxOpen) return;

    switch(e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        showPrevPhoto();
        break;
      case 'ArrowRight':
        showNextPhoto();
        break;
    }
  }

  // Lightbox
  function openLightbox(photoIndex) {
    if (currentAlbumIndex < 0 || !galleryData) return;

    const album = galleryData.groups[currentAlbumIndex];
    if (!album || !album.photos[photoIndex]) return;

    currentPhotoIndex = photoIndex;
    const photo = album.photos[photoIndex];

    const lightbox = document.getElementById('gallery-lightbox');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const description = document.getElementById('lightbox-description');
    const date = document.getElementById('lightbox-date');

    if (img) img.src = photo.url;
    if (title) title.textContent = photo.title;
    if (description) description.textContent = photo.description;
    if (date) date.textContent = photo.date;

    if (lightbox) {
      lightbox.classList.add('active');
      lightboxOpen = true;
      document.body.style.overflow = 'hidden';
    }
  }

  // CloseLightbox
  function closeLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
      lightbox.classList.remove('active');
      lightboxOpen = false;
      document.body.style.overflow = '';
    }
  }

  // Lightbox
  function showPrevPhoto() {
    if (currentAlbumIndex < 0 || !galleryData) return;

    const album = galleryData.groups[currentAlbumIndex];
    if (!album) return;

    currentPhotoIndex--;
    if (currentPhotoIndex < 0) {
      currentPhotoIndex = album.photos.length - 1;
    }

    updateLightboxPhoto();
  }

  // show
  function showNextPhoto() {
    if (currentAlbumIndex < 0 || !galleryData) return;

    const album = galleryData.groups[currentAlbumIndex];
    if (!album) return;

    currentPhotoIndex++;
    if (currentPhotoIndex >= album.photos.length) {
      currentPhotoIndex = 0;
    }

    updateLightboxPhoto();
  }

  // show
  function updateLightboxPhoto() {
    if (currentAlbumIndex < 0 || !galleryData) return;

    const album = galleryData.groups[currentAlbumIndex];
    if (!album || !album.photos[currentPhotoIndex]) return;

    const photo = album.photos[currentPhotoIndex];
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const description = document.getElementById('lightbox-description');
    const date = document.getElementById('lightbox-date');

    if (img) {
      img.style.opacity = '0';
      setTimeout(() => {
        img.src = photo.url;
        img.style.opacity = '1';
      }, 150);
    }
    if (title) title.textContent = photo.title;
    if (description) description.textContent = photo.description;
    if (date) date.textContent = photo.date;
  }

  // UpdateLightbox
  function cleanupGallery() {
    // Closelightbox
    closeLightbox();
    
    // Clean upgallery
    currentAlbumIndex = -1;
    currentPhotoIndex = -1;
    lightboxOpen = false;
    galleryData = null;

    // lightbox
    document.removeEventListener('keydown', handleKeydown);

    // state
    document.body.style.overflow = '';
  }

  // RemoveListen for
  window.initGallery = initGallery;
  window.cleanupGallery = cleanupGallery;

  // Restorebody
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
