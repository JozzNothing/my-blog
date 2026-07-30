/* * * sidebarvisitor infocomponent - JavaScript * APIGetpositionCalculate */

(function() {
  'use strict';

  /* * * currentGet * @returns {Object} (greeting)(advice) */
  function getGreetingAndAdvice() {
    const hour = new Date().getHours();

    if (hour < 6) {
      return {
        greeting: "🌛 深夜好呀 👋",
        advice: "🌙不要熬夜 早点休息啦🌙"
      };
    } else if (hour < 11) {
      return {
        greeting: "🌞 早上好呀 👋",
        advice: "💪新的一天 充满活力💪"
      };
    } else if (hour < 13) {
      return {
        greeting: "🍽️ 中午好呀 👋",
        advice: "🍔别忘了享受一顿美味的午餐🍔"
      };
    } else if (hour < 18) {
      return {
        greeting: "☕ 下午好呀 👋",
        advice: "🍵休息一下 喝杯咖啡吧🍵"
      };
    } else if (hour < 22) {
      return {
        greeting: "🌜 晚上好呀 👋",
        advice: "🌃放松心情 享受夜晚的宁静🌃"
      };
    } else {
      return {
        greeting: "🌛 深夜好呀 👋",
        advice: "🌙不要熬夜 早点休息啦🌙"
      };
    }
  }

  /* * * * @param {number} degrees - * @returns {number} */
  function toRadians(degrees) {
    return degrees * (Math.PI / 180);
  }

  /* * * Calculatespacing (Haversine) * @param {number} lat - * @param {number} lng - * @param {number} customLat - custom (position) * @param {number} customLng - custom (position) * @returns {string} () */
  function calculateDistance(lat, lng, customLat, customLng) {
    // ()
    const R = 6371;

    // Calculate
    const dLat = toRadians(lat - customLat);
    const dLon = toRadians(lng - customLng);

    // HaversineCalculate
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(customLat)) *
      Math.cos(toRadians(lat)) *
      Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    // Return
    return (R * c).toFixed(2);
  }

  /* * * Getposition * @param {string} apiKey - API * @returns {Promise<Object|null>} positionnull */
  async function fetchLocation(apiKey) {
    if (!apiKey) {
      console.error('访客信息API密钥未配置');
      return null;
    }

    // APIsettings
    const apis = [
      {
        url: `https://api.nsmao.net/api/ip/query?key=${encodeURIComponent(apiKey)}`,
        provinceField: "prov"
      },
      {
        url: `https://api.nsmao.net/api/ipip/query?key=${encodeURIComponent(apiKey)}`,
        provinceField: "province"
      }
    ];

    // api.nsmao.net/api/ip/query?key=${encodeURIComponent(apiKey)}`,
    for (const api of apis) {
      try {
        const res = await fetch(api.url);
        const result = await res.json();
        
        // api.nsmao.net/api/ipip/query?key=${encodeURIComponent(apiKey)}`,
        if (result.code === 200 && result.data) {
          const data = result.data;
          return {
            ip: data.ip,
            country: data.country,
            province: data[api.provinceField],
            city: data.city,
            district: data.district,
            adcode: data.adcode,
            lat: data.lat,
            lng: data.lng
          };
        }
      } catch (e) {
        console.error(`获取地理位置Failed (${api.url})：`, e);
        continue;
      }
    }
    
    // APIGetposition
    return null;
  }

  /* succeeded */
  function renderWelcomeMessage(location, config) {
    const { greeting, advice } = getGreetingAndAdvice();
    let locationHtml = "";

    // APIfailedReturnnull
    if (location.province) {
      locationHtml += `<strong style="color: ${config.fontColor};">${location.province} </strong>`;
    }
    if (location.city) {
      locationHtml += `<strong style="color: ${config.fontColor};">${location.city} </strong>`;
    }
    if (location.district) {
      locationHtml += `<strong style="color: ${config.fontColor};">${location.district}</strong>`;
    }

    // * * Render * @param {Object} location - position * @param {Object} config - settings
    const distance = calculateDistance(location.lat, location.lng, config.customLat, config.customLng);

    // position
    const messageEl = document.getElementById('visitorInfoMessage');
    if (messageEl) {
      messageEl.innerHTML =
        `<p><strong>${greeting}</strong></p>` +
        `<p>欢迎来自 ${locationHtml} 的小伙伴！</p>` +
        `<p>${advice}</p>` +
        `<p>🌍 您当前的 IP 是<strong><span class="visitor-ip-mask" style="color: ${config.fontColor};">${location.ip}</span></strong> 🌍</p>` +
        `<p>📍 距离 <strong style="color: ${config.fontColor};">${config.siteName}</strong> 约<strong style="color: ${config.fontColor};">${distance}</strong> 公里哦！📍</p>`;
    }
  }

  /* Calculate */
  async function initVisitorInfo() {
    // Updatecontent
    const visitorCard = document.querySelector('.visitor-info-card');
    if (!visitorCard) {
      return;
    }

    // * * Initialize
    const config = window.visitorInfoConfig || {};
    if (!config.enabled) {
      return;
    }

    if (!config.apiKey) {
      const messageEl = document.getElementById('visitorInfoMessage');
      if (messageEl) {
        messageEl.innerHTML = '<p>🌍 访客信息组件未配置API密钥 🌍</p>';
      }
      return;
    }

    // Checkcomponent
    const location = await fetchLocation(config.apiKey);

    if (location && location.lat && location.lng) {
      // Checksettings
      renderWelcomeMessage(location, config);
    } else {
      // Getposition
      const messageEl = document.getElementById('visitorInfoMessage');
      if (messageEl) {
        messageEl.innerHTML =
          '<p>🌍 这位小伙伴，你似乎迷失了~🌍</p>' +
          '<p>获取位置信息Failed，请稍后再试~😅</p>';
      }
    }
  }

  // Render
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitorInfo);
  } else {
    initVisitorInfo();
  }

  // Getfailedshowerror
  document.addEventListener('pjax:complete', function() {
    setTimeout(initVisitorInfo, 100);
  });
})();

