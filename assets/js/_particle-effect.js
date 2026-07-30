// background
// BeaconNav

(function() {
  'use strict';

  // Source comment translated from the original theme
  class ParticleEffect {
    constructor(options = {}) {
      this.canvas = null;
      this.ctx = null;
      this.particles = [];
      this.animationId = null;
      this.mouse = { x: 0, y: 0 };
      
      // defaultsettings
      this.config = {
        enable: options.enable !== false,
        particleCount: options.particleCount || 80,
        particleColor: options.particleColor || 'rgba(255, 255, 255, 0.5)',
        lineColor: options.lineColor || 'rgba(255, 255, 255, 0.1)',
        lineDistance: options.lineDistance || 150,
        particleSpeed: options.particleSpeed || 0.5,
        particleRadius: options.particleRadius || 1.5,
        interactive: options.interactive !== false,
        zIndex: options.zIndex || 0
      };
      
      if (this.config.enable) {
        this.init();
      }
    }

    init() {
      // Create canvas
      this.canvas = document.createElement('canvas');
      this.canvas.id = 'particle-canvas';
      this.canvas.style.position = 'fixed';
      this.canvas.style.top = '0';
      this.canvas.style.left = '0';
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      this.canvas.style.pointerEvents = 'none';
      this.canvas.style.zIndex = this.config.zIndex;
      this.canvas.style.opacity = '1';
      
      // body
      document.body.insertBefore(this.canvas, document.body.firstChild);
      
      this.ctx = this.canvas.getContext('2d');
      
      // Set canvas
      this.resize();
      
      // Create
      this.createParticles();
      
      // Bind events
      this.bindEvents();
      
      // animation
      this.animate();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    createParticles() {
      this.particles = [];
      for (let i = 0; i < this.config.particleCount; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          vx: (Math.random() - 0.5) * this.config.particleSpeed,
          vy: (Math.random() - 0.5) * this.config.particleSpeed,
          radius: this.config.particleRadius
        });
      }
    }

    bindEvents() {
      // Source comment translated from the original theme
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          this.resize();
          this.createParticles();
        }, 100);
      });

      // ()
      if (this.config.interactive) {
        window.addEventListener('mousemove', (e) => {
          this.mouse.x = e.clientX;
          this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
          this.mouse.x = -1000;
          this.mouse.y = -1000;
        });
      }

      // PJAX pageReinitialize
      document.addEventListener('pjax:complete', () => {
        if (this.canvas && this.canvas.parentNode) {
          // page
          this.resize();
        }
      });
    }

    draw() {
      // Source comment translated from the original theme
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Update
      for (let i = 0; i < this.particles.length; i++) {
        const particle = this.particles[i];
        
        // Updateposition
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Source comment translated from the original theme
        if (particle.x < 0 || particle.x > this.canvas.width) {
          particle.vx = -particle.vx;
        }
        if (particle.y < 0 || particle.y > this.canvas.height) {
          particle.vy = -particle.vy;
        }
        
        // Source comment translated from the original theme
        particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
        
        // Source comment translated from the original theme
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = this.config.particleColor;
        this.ctx.fill();
        
        // Source comment translated from the original theme
        for (let j = i + 1; j < this.particles.length; j++) {
          const otherParticle = this.particles[j];
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < this.config.lineDistance) {
            const opacity = (1 - distance / this.config.lineDistance) * 0.5;
            this.ctx.beginPath();
            this.ctx.moveTo(particle.x, particle.y);
            this.ctx.lineTo(otherParticle.x, otherParticle.y);
            // Settransparent
            let strokeColor = this.config.lineColor;
            if (strokeColor.includes('rgba')) {
              // rgba transparent
              strokeColor = strokeColor.replace(/rgba\(([^)]+)\)/, (match, content) => {
                const parts = content.split(',');
                if (parts.length === 4) {
                  return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${opacity.toFixed(2)})`;
                }
                return match;
              });
            }
            this.ctx.strokeStyle = strokeColor;
            this.ctx.lineWidth = 0.5;
            this.ctx.stroke();
          }
        }
        
        // (enable)
        if (this.config.interactive && this.mouse.x !== 0 && this.mouse.y !== 0) {
          const dx = particle.x - this.mouse.x;
          const dy = particle.y - this.mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < this.config.lineDistance * 2) {
            const opacity = (1 - distance / (this.config.lineDistance * 2)) * 0.3;
            this.ctx.beginPath();
            this.ctx.moveTo(particle.x, particle.y);
            this.ctx.lineTo(this.mouse.x, this.mouse.y);
            // Settransparent
            let strokeColor = this.config.lineColor;
            if (strokeColor.includes('rgba')) {
              // rgba transparent
              strokeColor = strokeColor.replace(/rgba\(([^)]+)\)/, (match, content) => {
                const parts = content.split(',');
                if (parts.length === 4) {
                  return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${opacity.toFixed(2)})`;
                }
                return match;
              });
            }
            this.ctx.strokeStyle = strokeColor;
            this.ctx.lineWidth = 0.5;
            this.ctx.stroke();
          }
        }
      }
    }

    animate() {
      this.draw();
      this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
      if (this.canvas && this.canvas.parentNode) {
        this.canvas.parentNode.removeChild(this.canvas);
      }
    }
  }

  // Initialize
  function initParticleEffect() {
    // Checksettings
    if (!window.siteConfig) {
      console.warn('Particle Effect: siteConfig not found');
      return;
    }

    const particleEnable = window.siteConfig.particleEffectEnable === true || 
                          window.siteConfig.particleEffectEnable === 'true' || 
                          String(window.siteConfig.particleEffectEnable).toLowerCase() === 'true';

    if (!particleEnable) {
      return;
    }

    // Read settings
    const config = {
      enable: true,
      particleCount: parseInt(window.siteConfig.particleEffectCount || '80', 10),
      particleColor: window.siteConfig.particleEffectColor || 'rgba(255, 255, 255, 0.5)',
      lineColor: window.siteConfig.particleEffectLineColor || 'rgba(255, 255, 255, 0.1)',
      lineDistance: parseInt(window.siteConfig.particleEffectLineDistance || '150', 10),
      particleSpeed: parseFloat(window.siteConfig.particleEffectSpeed || '0.5'),
      particleRadius: parseFloat(window.siteConfig.particleEffectRadius || '1.5'),
      interactive: window.siteConfig.particleEffectInteractive !== false,
      zIndex: parseInt(window.siteConfig.particleEffectZIndex || '0', 10)
    };

    // color
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    
    // color
    if (!config.particleColor || config.particleColor.trim() === '') {
      if (currentTheme === 'dark') {
        config.particleColor = 'rgba(255, 255, 255, 0.5)';
      } else {
        config.particleColor = 'rgba(0, 0, 0, 0.3)';
      }
    } else {
      // color, rgba
      if (config.particleColor.startsWith('#')) {
        const hex = config.particleColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        config.particleColor = `rgba(${r}, ${g}, ${b}, 0.5)`;
      }
    }
    
    // color
    if (!config.lineColor || config.lineColor.trim() === '') {
      if (currentTheme === 'dark') {
        config.lineColor = 'rgba(255, 255, 255, 0.1)';
      } else {
        config.lineColor = 'rgba(0, 0, 0, 0.1)';
      }
    } else {
      // color, rgba
      if (config.lineColor.startsWith('#')) {
        const hex = config.lineColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        config.lineColor = `rgba(${r}, ${g}, ${b}, 0.1)`;
      }
    }

    // Create
    window.particleEffect = new ParticleEffect(config);

    // Listen for
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          const newTheme = document.documentElement.getAttribute('data-theme') || 'light';
          if (window.particleEffect) {
            // Updatecolor (customcolor)
            const customParticleColor = window.siteConfig.particleEffectColor && 
                                       window.siteConfig.particleEffectColor.trim() !== '';
            const customLineColor = window.siteConfig.particleEffectLineColor && 
                                  window.siteConfig.particleEffectLineColor.trim() !== '';
            
            if (!customParticleColor) {
              if (newTheme === 'dark') {
                window.particleEffect.config.particleColor = 'rgba(255, 255, 255, 0.5)';
              } else {
                window.particleEffect.config.particleColor = 'rgba(0, 0, 0, 0.3)';
              }
            }
            
            if (!customLineColor) {
              if (newTheme === 'dark') {
                window.particleEffect.config.lineColor = 'rgba(255, 255, 255, 0.1)';
              } else {
                window.particleEffect.config.lineColor = 'rgba(0, 0, 0, 0.1)';
              }
            }
          }
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  // DOM loadInitialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticleEffect);
  } else {
    initParticleEffect();
  }

  // PJAX pageReinitialize
  document.addEventListener('pjax:complete', () => {
    if (window.particleEffect) {
      // page,
      window.particleEffect.resize();
    } else {
      // Initialize, Initialize
      initParticleEffect();
    }
  });
})();

