/* =================================================================== rewardbutton - CSS hover =================================================================== */

function initReward() {
  const rewardButton = document.getElementById('rewardButton');
  const rewardPanel = document.getElementById('rewardPanel');
  
  if (!rewardButton || !rewardPanel) return;
  
  // mobile ()
  // , show, hide
  let isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    let isShowingPanel = false;
    
    rewardButton.addEventListener('click', function(e) {
      e.stopPropagation();
      e.preventDefault();
      
      if (!isShowingPanel) {
        // show
        rewardPanel.style.opacity = '1';
        rewardPanel.style.visibility = 'visible';
        rewardPanel.style.transform = 'translateX(-50%) translateY(0)';
        isShowingPanel = true;
      } else {
        // hide
        rewardPanel.style.opacity = '0';
        rewardPanel.style.visibility = 'hidden';
        rewardPanel.style.transform = 'translateX(-50%) translateY(-10px)';
        isShowingPanel = false;
      }
    });
    
    // pagehide
    document.addEventListener('click', function(e) {
      if (isShowingPanel && !rewardButton.contains(e.target) && !rewardPanel.contains(e.target)) {
        rewardPanel.style.opacity = '0';
        rewardPanel.style.visibility = 'hidden';
        rewardPanel.style.transform = 'translateX(-50%) translateY(-10px)';
        isShowingPanel = false;
      }
    });
    
    // Click event
    rewardPanel.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  }
  // CSS :hover , JavaScript
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReward);
} else {
  initReward();
}

// PJAX
if (typeof window.initReward === 'undefined') {
  window.initReward = initReward;
}

