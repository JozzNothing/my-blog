// code blockAddcopybutton
document.addEventListener('DOMContentLoaded', () => {
    // code block
    document.querySelectorAll('.post-content pre').forEach(pre => {
      // Createcopybutton
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
      
      // AddClick event
      copyBtn.addEventListener('click', () => {
        // Getcode blockcontent
        const code = pre.querySelector('code').innerText;
        
        // copy
        navigator.clipboard.writeText(code).then(() => {
          // showsucceededstate
          copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
          copyBtn.classList.add('success');
          
          // 2Restorestate
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
            copyBtn.classList.remove('success');
          }, 2000);
        }).catch(err => {
          console.error('Copy failed:', err);
          copyBtn.innerHTML = '<i class="fas fa-times"></i> Failed';
        });
      });
      
      // buttonAddcode block
      pre.appendChild(copyBtn);
    });
  });