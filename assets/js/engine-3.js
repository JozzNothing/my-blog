// Source comment translated from the original theme
class MasonryInfiniteScroll {
  constructor() {
    this.container = document.getElementById('masonry-container');
    this.columns = this.container?.querySelectorAll('.masonry-column') || [];
    this.loadMoreBtn = document.getElementById('load-more-btn');
    this.loadingSpinner = document.getElementById('loading-spinner');
    this.currentPage = 2;
    this.totalPages = parseInt(this.loadMoreBtn?.dataset.totalPages) || 1;
    this.isLoading = false;
    // load,
    this.hasMorePages = true;

    this.init();
  }

  init() {
    if (!this.loadMoreBtn || !this.hasMorePages) {
      this.hideLoadMore();
      return;
    }

    // Initializepost
    this.initializeExistingPosts();

    // loadbuttonClick event
    this.loadMoreBtn.addEventListener('click', () => this.loadMorePosts());

    // load
    window.addEventListener('scroll', () => this.handleScroll());

    this.checkMorePages();
  }

  // Initializepostlayout
  initializeExistingPosts() {
    const existingPosts = document.querySelectorAll('.masonry-item');
    existingPosts.forEach((post, index) => {
      // Checkpost
      const parentColumn = post.closest('.masonry-column');
      if (!parentColumn) {
        // post, Add
        this.addPostToMasonry(post, index);
      }
      // Removepositionpost,
    });
  }

  // post3
  addPostToMasonry(postElement, index) {
    if (this.columns.length === 0) return;

    // Calculate (0,1,2 1,2,3)
    const columnIndex = index % 3;
    const targetColumn = this.columns[columnIndex];

    // Add
    const clonedPost = postElement.cloneNode(true);
    targetColumn.appendChild(clonedPost);
  }

  async loadMorePosts() {
    if (this.isLoading || !this.hasMorePages) return;

    this.isLoading = true;
    this.showLoading();

    try {
      const response = await fetch(`/?page=${this.currentPage}`);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const html = await response.text();

      // HTMLGetpost
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newPostsContainer = doc.querySelector('.masonry-grid');
      
      if (newPostsContainer) {
        const newPosts = newPostsContainer.querySelectorAll('.masonry-item');
        
        if (newPosts.length > 0) {
          // Getcurrentpostlink
          const existingLinks = new Set();
          document.querySelectorAll('.masonry-item .post-title a').forEach(link => {
            existingLinks.add(link.href);
          });
          
          // post
          const uniqueNewPosts = newPosts.filter(post => {
            const postLink = post.querySelector('.post-title a').href;
            return !existingLinks.has(postLink);
          });
          
          if (uniqueNewPosts.length > 0) {
            // Calculatecurrentpost, post
            const existingPosts = document.querySelectorAll('.masonry-item');
            const startIndex = existingPosts.length;
            
            uniqueNewPosts.forEach((post, index) => {
              this.addPostToMasonry(post, startIndex + index);
            });

            this.currentPage++;
            // page, Return
            this.hasMorePages = true;
            this.checkMorePages();
            
            // custom, componentcontentload
            window.dispatchEvent(new CustomEvent('masonryContentLoaded'));
          } else {
            // post, next page
            this.currentPage++;
            this.hasMorePages = true;
            this.checkMorePages();
          }
        } else {
          // Return, next page
          this.currentPage++;
          this.hasMorePages = true;
          this.checkMorePages();
        }
      }

    } catch (error) {
      console.error('加载更多文章Failed:', error);
      // load
      this.currentPage++;
      this.hasMorePages = true;
    } finally {
      this.isLoading = false;
      this.hideLoading();
      this.checkMorePages();
    }
  }

  handleScroll() {
    if (this.isLoading || !this.hasMorePages) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // footer300pxload
    if (scrollTop + windowHeight >= documentHeight - 300) {
      this.loadMorePosts();
    }
  }

  showLoading() {
    if (this.loadMoreBtn) this.loadMoreBtn.style.display = 'none';
    if (this.loadingSpinner) this.loadingSpinner.style.display = 'flex';
  }

  hideLoading() {
    if (this.loadMoreBtn) this.loadMoreBtn.style.display = 'block';
    if (this.loadingSpinner) this.loadingSpinner.style.display = 'none';
  }

  hideLoadMore() {
    if (this.loadMoreBtn) this.loadMoreBtn.style.display = 'none';
    if (this.loadingSpinner) this.loadingSpinner.style.display = 'none';
  }

  checkMorePages() {
    if (!this.hasMorePages) {
      this.hideLoadMore();
    }
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  if (document.querySelector('.masonry-grid')) {
    new MasonryInfiniteScroll();
  }
});