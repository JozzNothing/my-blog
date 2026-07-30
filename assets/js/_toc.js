// posttable of contents -
function initToc() {
  const toc = document.querySelector('.aside-card .toc-content');
  if (!toc) return;

  // Get alltitle
  const headings = Array.from(
    document.querySelectorAll('article h1[id], article h2[id], article h3[id], article h4[id]')
  );
  const tocLinks = toc.querySelectorAll('.toc-content a');
  
  if (headings.length === 0 || tocLinks.length === 0) return;

  // Create - settings
  const observer = new IntersectionObserver((entries) => {
    try {
      let currentActive = null;
      
      entries.forEach((entry) => {
        if (!entry.target || !entry.isIntersecting) return;
        
        const id = entry.target.getAttribute('id');
        if (!id) return;

        const tocLink = toc.querySelector(`.toc-content a[href="#${id}"]`);
        if (!tocLink) return;

        const listItem = tocLink.parentElement;
        if (!listItem) return;

        // currenttitle
        if (!currentActive) {
          currentActive = listItem;
        } else if (entry.boundingClientRect && entry.boundingClientRect.top) {
          // data
          currentActive = listItem;
        }
      });

      // Removeactive
      toc.querySelectorAll('.toc-content li.active').forEach(item => {
        item.classList.remove('active');
      });

      // currentAddactive
      if (currentActive && currentActive.classList) {
        currentActive.classList.add('active');
        
        // : current
        const tocContent = toc.querySelector('.toc-content');
        if (tocContent && tocContent.scrollHeight > tocContent.clientHeight) {
          const scrollTop = currentActive.offsetTop - tocContent.offsetTop - 30;
          if (scrollTop >= 0) {
            tocContent.scrollTo({
              top: scrollTop,
              behavior: 'smooth'
            });
          }
        }
      }
    } catch (error) {
      // table of contents,
    }
  }, {
    rootMargin: '0px 0px -50% 0px',
    threshold: 0.1
  });

  // title
  headings.forEach(heading => {
    if (heading.id) {
      observer.observe(heading);
    }
  });

  // table of contents
  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href')?.substring(1);
      if (!targetId) return;
      
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        history.pushState(null, null, `#${targetId}`);
      }
    });
  });
}

// Initialize after the page finishes loading
document.addEventListener('DOMContentLoaded', initToc);

// , pjax
window.initToc = initToc;