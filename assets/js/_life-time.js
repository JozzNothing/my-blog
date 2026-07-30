// - component
(function() {
  'use strict';

  function initLifeTime() {
    // component, Return
    if (!document.querySelector('.life-time-card')) {
      return;
    }

    function getLifeTime() {
      // current
      const nowDate = +new Date();
      
      // (00:00:00)
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStartDate = today.getTime();
      
      // ()
      const todayPassHours = (nowDate - todayStartDate) / 1000 / 60 / 60;
      // Source comment translated from the original theme
      const todayPassHoursPercent = (todayPassHours / 24) * 100;
      
      const dayProgressEl = document.getElementById('dayProgress');
      if (dayProgressEl) {
        const span = dayProgressEl.querySelector('.title span');
        const progressInner = dayProgressEl.querySelector('.progress-inner');
        const progressPercentage = dayProgressEl.querySelector('.progress-percentage');
        if (span) span.textContent = Math.floor(todayPassHours);
        if (progressInner) progressInner.style.width = Math.floor(todayPassHoursPercent) + '%';
        if (progressPercentage) progressPercentage.textContent = Math.floor(todayPassHoursPercent) + '%';
      }
      
      // current (0=, 1=...6=)
      const weeks = {
        0: 7,  // 7
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6
      };
      const weekDay = weeks[new Date().getDay()];
      const weekDayPassPercent = (weekDay / 7) * 100;
      
      const weekProgressEl = document.getElementById('weekProgress');
      if (weekProgressEl) {
        const span = weekProgressEl.querySelector('.title span');
        const progressInner = weekProgressEl.querySelector('.progress-inner');
        const progressPercentage = weekProgressEl.querySelector('.progress-percentage');
        if (span) span.textContent = weekDay;
        if (progressInner) progressInner.style.width = Math.floor(weekDayPassPercent) + '%';
        if (progressPercentage) progressPercentage.textContent = Math.floor(weekDayPassPercent) + '%';
      }
      
      // Source comment translated from the original theme
      const year = new Date().getFullYear();
      const month = new Date().getMonth() + 1; // current (1-12)
      const date = new Date().getDate(); // current
      // Getcurrent
      const monthAll = new Date(year, month, 0).getDate();
      const monthPassPercent = (date / monthAll) * 100;
      
      const monthProgressEl = document.getElementById('monthProgress');
      if (monthProgressEl) {
        const span = monthProgressEl.querySelector('.title span');
        const progressInner = monthProgressEl.querySelector('.progress-inner');
        const progressPercentage = monthProgressEl.querySelector('.progress-percentage');
        if (span) span.textContent = date;
        if (progressInner) progressInner.style.width = Math.floor(monthPassPercent) + '%';
        if (progressPercentage) progressPercentage.textContent = Math.floor(monthPassPercent) + '%';
      }
      
      // ()
      const yearPass = (month / 12) * 100;
      
      const yearProgressEl = document.getElementById('yearProgress');
      if (yearProgressEl) {
        const span = yearProgressEl.querySelector('.title span');
        const progressInner = yearProgressEl.querySelector('.progress-inner');
        const progressPercentage = yearProgressEl.querySelector('.progress-percentage');
        if (span) span.textContent = month;
        if (progressInner) progressInner.style.width = Math.floor(yearPass) + '%';
        if (progressPercentage) progressPercentage.textContent = Math.floor(yearPass) + '%';
      }
    }

    // Source comment translated from the original theme
    getLifeTime();
    
    // Update
    setInterval(() => {
      getLifeTime();
    }, 1000);
  }

  // Initialize after the page finishes loading
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLifeTime);
  } else {
    initLifeTime();
  }

  // PJAXReinitialize
  document.addEventListener('pjax:complete', function() {
    setTimeout(initLifeTime, 100);
  });
})();

