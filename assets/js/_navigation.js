// mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const siteNavMain = document.querySelector('.site-nav-main');
    
    // : , state (/)
    const dropdownToggles = document.querySelectorAll('.nav-item-dropdown > .nav-link-main, .nav-item-subdropdown > .nav-dropdown-link.has-children');
    
    if (mobileMenuToggle && siteNavMain) {
      mobileMenuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        siteNavMain.classList.toggle('mobile-open');
        mobileMenuToggle.classList.toggle('active');
      });
      
      // Source comment translated from the original theme
      document.addEventListener('click', function(event) {
        if (!event.target.closest('.site-header')) {
          siteNavMain.classList.remove('mobile-open');
          mobileMenuToggle.classList.remove('active');
        }
      });
      
      // link (mobile)
      siteNavMain.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
          if (event.target.tagName === 'A') {
            siteNavMain.classList.remove('mobile-open');
            mobileMenuToggle.classList.remove('active');
          }
        }
      });
    }

    // , ()
    dropdownToggles.forEach(function(toggle) {
      toggle.addEventListener('click', function(e) {
        // (mobilestyles)
        if (window.innerWidth > 768) {
          e.preventDefault();
          const parent = this.parentElement;
          const opened = document.querySelectorAll('.nav-item-dropdown.open, .nav-item-subdropdown.open');
          opened.forEach(function(el){ if (el !== parent) el.classList.remove('open'); });
          parent.classList.toggle('open');
        }
      });
    });

    document.addEventListener('click', function(e) {
      if (!e.target.closest('.site-nav-main')) {
        document.querySelectorAll('.nav-item-dropdown.open, .nav-item-subdropdown.open').forEach(function(el){
          el.classList.remove('open');
        });
      }
    });
  });