// ===== running time =====

let runningTimeInterval = null;

// Initializerunning timeshow
function initRunningTime() {
  const container = document.querySelector('.footer-running-time');
  if (!container) return;
  
  const startDateStr = container.dataset.startDate;
  if (!startDateStr) return;
  
  // Source comment translated from the original theme
  const startDate = new Date(startDateStr);
  if (isNaN(startDate.getTime())) {
    return;
  }
  
  // Updateshow
  function updateRunningTime() {
    const now = new Date();
    const diff = now - startDate;
    
    // Calculate
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Updateshow
    const timeEl = container.querySelector('.running-time-value');
    if (timeEl) {
      timeEl.innerHTML = `<span class="time-unit">${days}</span> 天 <span class="time-unit">${hours}</span> 时 <span class="time-unit">${minutes}</span> 分 <span class="time-unit">${seconds}</span> 秒`;
    }
  }
  
  // Update
  updateRunningTime();
  
  // Update
  runningTimeInterval = setInterval(updateRunningTime, 1000);
}

// Clean uprunning time
function cleanupRunningTime() {
  if (runningTimeInterval) {
    clearInterval(runningTimeInterval);
    runningTimeInterval = null;
  }
}

// (PJAX)
window.initRunningTime = initRunningTime;
window.cleanupRunningTime = cleanupRunningTime;

// pageloadInitialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRunningTime);
} else {
  initRunningTime();
}

