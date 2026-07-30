/* * * tabs */

function initTabs() {
  const tabsContainers = document.querySelectorAll('.tabs-container');
  
  if (!tabsContainers.length) return;

  tabsContainers.forEach(container => {
    const tabButtons = container.querySelectorAll('.tab-button');
    const tabPanes = container.querySelectorAll('.tab-pane');
    const tabsNav = container.querySelector('.tabs-nav');

    // Check
    checkScrollable(tabsNav);

    // buttonAddClick event
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        const tabIndex = this.getAttribute('data-tab');
        const containerId = this.getAttribute('data-container');
        const currentContainer = document.getElementById(containerId);

        if (!currentContainer) return;

        // Removestate
        const allButtons = currentContainer.querySelectorAll('.tab-button');
        const allPanes = currentContainer.querySelectorAll('.tab-pane');

        allButtons.forEach(btn => btn.classList.remove('active'));
        allPanes.forEach(pane => pane.classList.remove('active'));

        // Addcurrentstate
        this.classList.add('active');
        const targetPane = currentContainer.querySelector(`.tab-pane[data-tab="${tabIndex}"]`);
        if (targetPane) {
          targetPane.classList.add('active');

          // content ()
          const offset = currentContainer.getBoundingClientRect().top + window.pageYOffset - 80;
          if (window.pageYOffset > offset) {
            window.scrollTo({
              top: offset,
              behavior: 'smooth'
            });
          }
        }

        // Savecurrenttabsstate sessionStorage
        const containerId2 = currentContainer.id;
        if (containerId2) {
          sessionStorage.setItem(`tab-${containerId2}`, tabIndex);
        }
      });
    });

    // RestoreSavetabsstate
    const containerId = container.id;
    if (containerId) {
      const savedTab = sessionStorage.getItem(`tab-${containerId}`);
      if (savedTab) {
        const savedButton = container.querySelector(`.tab-button[data-tab="${savedTab}"]`);
        if (savedButton) {
          savedButton.click();
        }
      }
    }

    // Check
    window.addEventListener('resize', () => {
      checkScrollable(tabsNav);
    });
  });
}

/* * * Checktabs */
function checkScrollable(nav) {
  if (!nav) return;

  if (nav.scrollWidth > nav.clientWidth) {
    nav.classList.add('has-scroll');
  } else {
    nav.classList.remove('has-scroll');
  }
}

/* * * Clean uptabsListen for */
function cleanupTabs() {
  const tabsContainers = document.querySelectorAll('.tabs-container');
  
  tabsContainers.forEach(container => {
    const tabButtons = container.querySelectorAll('.tab-button');
    
    // RemoveListen for ()
    tabButtons.forEach(button => {
      const newButton = button.cloneNode(true);
      button.parentNode.replaceChild(newButton, button);
    });
  });
}

// pageloadInitialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTabs);
} else {
  initTabs();
}

// Source comment translated from the original theme
window.initTabs = initTabs;
window.cleanupTabs = cleanupTabs;

