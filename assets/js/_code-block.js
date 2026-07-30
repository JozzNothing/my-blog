// code block
document.addEventListener('DOMContentLoaded', function() {
    // code block
    const codeBlocks = document.querySelectorAll('article.post .post-content pre');
    
    codeBlocks.forEach((pre, index) => {
      // code
      const language = detectCodeLanguage(pre);
      const code = pre.textContent || '';
      
      // Createcodecontainer
      const container = document.createElement('div');
      container.className = 'code-container';
      
      // Createcodeheader
      const header = document.createElement('div');
      header.className = 'code-header';
      
      // show
      const languageSpan = document.createElement('span');
      languageSpan.className = 'code-language';
      languageSpan.innerHTML = `<i class="fas fa-code"></i>${language}`;
      
      // buttoncontainer
      const actions = document.createElement('div');
      actions.className = 'code-actions';
      
      // copybutton
      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-btn copy-btn';
      copyBtn.innerHTML = '<i class="far fa-copy"></i>Copy';
      copyBtn.title = 'Copy code';
      
      // button
      const downloadBtn = document.createElement('button');
      downloadBtn.className = 'code-btn download-btn';
      downloadBtn.innerHTML = '<i class="fas fa-download"></i>Download';
      downloadBtn.title = 'Download code';
      
      // button
      const foldBtn = document.createElement('button');
      foldBtn.className = 'code-btn fold-btn';
      foldBtn.innerHTML = '<i class="fas fa-chevron-down"></i>Collapse';
      foldBtn.title = 'Collapse代码';
      
      // header
      actions.appendChild(copyBtn);
      actions.appendChild(downloadBtn);
      actions.appendChild(foldBtn);
      header.appendChild(languageSpan);
      header.appendChild(actions);
      
      // Createcodecontentcontainer
      const content = document.createElement('div');
      content.className = 'code-content';
      
      // pre container
      content.appendChild(pre.cloneNode(true));
      container.appendChild(header);
      container.appendChild(content);
      
      // pre
      pre.parentNode.replaceChild(container, pre);
      
      // copy
      copyBtn.addEventListener('click', function() {
        navigator.clipboard.writeText(code).then(() => {
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<i class="fas fa-check"></i>Copied';
          copyBtn.style.background = 'var(--accent)';
          copyBtn.style.borderColor = 'var(--accent)';
          copyBtn.style.color = '#fff';
          
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '';
            copyBtn.style.borderColor = '';
            copyBtn.style.color = '';
          }, 2000);
        }).catch(err => {
          console.error('Copy failed:', err);
          copyBtn.innerHTML = '<i class="fas fa-times"></i>Failed';
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="far fa-copy"></i>Copy';
          }, 2000);
        });
      });
      
      // Source comment translated from the original theme
      downloadBtn.addEventListener('click', function() {
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${language}-${Date.now()}.${getFileExtension(language)}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
      
      // Source comment translated from the original theme
      let isCollapsed = false;
      const preElement = content.querySelector('pre');
      
      // Checkcode, 20
      const lineCount = code.split('\n').length;
      if (lineCount > 20) {
        isCollapsed = true;
        preElement.classList.add('collapsed');
        foldBtn.innerHTML = '<i class="fas fa-chevron-down"></i>展开';
        
        // Addbutton
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'code-toggle collapsed';
        toggleBtn.innerHTML = '<i class="fas fa-chevron-down"></i>展开代码';
        content.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', function() {
          isCollapsed = !isCollapsed;
          preElement.classList.toggle('collapsed', isCollapsed);
          foldBtn.innerHTML = isCollapsed ? 
            '<i class="fas fa-chevron-down"></i>展开' : 
            '<i class="fas fa-chevron-up"></i>Collapse';
          toggleBtn.classList.toggle('collapsed', isCollapsed);
          toggleBtn.innerHTML = isCollapsed ? 
            '<i class="fas fa-chevron-down"></i>展开代码' : 
            '<i class="fas fa-chevron-up"></i>收起代码';
        });
      }
      
      foldBtn.addEventListener('click', function() {
        isCollapsed = !isCollapsed;
        preElement.classList.toggle('collapsed', isCollapsed);
        foldBtn.innerHTML = isCollapsed ? 
          '<i class="fas fa-chevron-down"></i>展开' : 
          '<i class="fas fa-chevron-up"></i>Collapse';
        
        // UpdateCreatefooterbutton
        let toggleBtn = content.querySelector('.code-toggle');
        if (!toggleBtn && isCollapsed) {
          toggleBtn = document.createElement('button');
          toggleBtn.className = 'code-toggle collapsed';
          content.appendChild(toggleBtn);
          
          toggleBtn.addEventListener('click', function() {
            isCollapsed = !isCollapsed;
            preElement.classList.toggle('collapsed', isCollapsed);
            foldBtn.innerHTML = isCollapsed ? 
              '<i class="fas fa-chevron-down"></i>展开' : 
              '<i class="fas fa-chevron-up"></i>Collapse';
            toggleBtn.classList.toggle('collapsed', isCollapsed);
            toggleBtn.innerHTML = isCollapsed ? 
              '<i class="fas fa-chevron-down"></i>展开代码' : 
              '<i class="fas fa-chevron-up"></i>收起代码';
          });
        }
        
        if (toggleBtn) {
          toggleBtn.classList.toggle('collapsed', isCollapsed);
          toggleBtn.innerHTML = isCollapsed ? 
            '<i class="fas fa-chevron-down"></i>展开代码' : 
            '<i class="fas fa-chevron-up"></i>收起代码';
          
          if (!isCollapsed) {
            setTimeout(() => {
              if (!isCollapsed && toggleBtn) {
                toggleBtn.remove();
              }
            }, 300);
          }
        }
      });
    });
    
    // code
    function detectCodeLanguage(preElement) {
      let language = 'code';
      
      // 1. Checkpre
      const preClasses = preElement.className.split(/\s+/);
      for (const cls of preClasses) {
        // language-xxx lang-xxx
        const match = cls.match(/^(language|lang)-(.+)$/);
        if (match) {
          language = match[2];
          break;
        }
      }
      
      // 2. pre, Checkcode
      if (language === 'code' && preElement.firstElementChild && preElement.firstElementChild.tagName === 'CODE') {
        const codeElement = preElement.firstElementChild;
        const codeClasses = codeElement.className.split(/\s+/);
        for (const cls of codeClasses) {
          const match = cls.match(/^(language|lang)-(.+)$/);
          if (match) {
            language = match[2];
            break;
          }
        }
      }
      
      // 3. , show
      const languageMap = {
        'js': 'JavaScript',
        'javascript': 'JavaScript',
        'ts': 'TypeScript',
        'typescript': 'TypeScript',
        'py': 'Python',
        'python': 'Python',
        'html': 'HTML',
        'css': 'CSS',
        'scss': 'SCSS',
        'sass': 'SASS',
        'less': 'LESS',
        'json': 'JSON',
        'xml': 'XML',
        'md': 'Markdown',
        'markdown': 'Markdown',
        'yml': 'YAML',
        'yaml': 'YAML',
        'bash': 'Bash',
        'shell': 'Shell',
        'sh': 'Shell',
        'zsh': 'Zsh',
        'powershell': 'PowerShell',
        'ps1': 'PowerShell',
        'cpp': 'C++',
        'c++': 'C++',
        'c': 'C',
        'cs': 'C#',
        'csharp': 'C#',
        'java': 'Java',
        'php': 'PHP',
        'rb': 'Ruby',
        'ruby': 'Ruby',
        'go': 'Go',
        'golang': 'Go',
        'rs': 'Rust',
        'rust': 'Rust',
        'sql': 'SQL',
        'mysql': 'MySQL',
        'pgsql': 'PostgreSQL',
        'dockerfile': 'Dockerfile',
        'docker': 'Dockerfile',
        'makefile': 'Makefile',
        'make': 'Makefile'
      };
      
      return languageMap[language] || language.charAt(0).toUpperCase() + language.slice(1);
    }
    
    // Get
    function getFileExtension(language) {
      const extensions = {
        'javascript': 'js',
        'typescript': 'ts',
        'python': 'py',
        'java': 'java',
        'cpp': 'cpp',
        'c': 'c',
        'csharp': 'cs',
        'html': 'html',
        'css': 'css',
        'scss': 'scss',
        'sass': 'sass',
        'less': 'less',
        'php': 'php',
        'ruby': 'rb',
        'go': 'go',
        'rust': 'rs',
        'shell': 'sh',
        'bash': 'sh',
        'json': 'json',
        'xml': 'xml',
        'yaml': 'yml',
        'markdown': 'md'
      };
      
      // , language
      const reverseMap = {
        'JavaScript': 'js',
        'TypeScript': 'ts',
        'Python': 'py',
        'Java': 'java',
        'C++': 'cpp',
        'C': 'c',
        'C#': 'cs',
        'HTML': 'html',
        'CSS': 'css',
        'SCSS': 'scss',
        'SASS': 'sass',
        'LESS': 'less',
        'PHP': 'php',
        'Ruby': 'rb',
        'Go': 'go',
        'Rust': 'rs',
        'Shell': 'sh',
        'Bash': 'sh',
        'JSON': 'json',
        'XML': 'xml',
        'YAML': 'yml',
        'Markdown': 'md'
      };
      
      return reverseMap[language] || extensions[language.toLowerCase()] || 'txt';
    }
  });