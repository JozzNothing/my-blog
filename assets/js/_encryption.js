// postencryption
function initEncryption() {
    // Clean upencryption (page)
    cleanupEncryptionOverlay();
    
    // contentencryption
    initPartialEncryption();
    
    // encryption
    initFullEncryption();
}

// Clean upencryption
function cleanupEncryptionOverlay() {
    const existingOverlay = document.querySelector('.full-encryption-overlay');
    if (existingOverlay) {
        existingOverlay.remove();
    }
}

// contentencryption
function initPartialEncryption() {
    const encryptedContents = document.querySelectorAll('.encrypted-content');
    
    encryptedContents.forEach(container => {
        const submitBtn = container.querySelector('.encryption-submit');
        const passwordInput = container.querySelector('.encryption-password');
        const errorMsg = container.querySelector('.encryption-error');
        const encryptionBox = container.querySelector('.encryption-box');
        const encryptedData = container.querySelector('.encrypted-data');
        const encryptedDataSource = container.querySelector('.encrypted-data-source');
        const storedPassword = container.dataset.password; // SHA256 hash
        
        // SHA256 hash
        if (encryptedDataSource && encryptedDataSource.innerHTML.trim()) {
            try {
                const contentHTML = encryptedDataSource.innerHTML;
                // content, show
                const encodedContent = btoa(unescape(encodeURIComponent(contentHTML)));
                container.dataset.encryptedContent = encodedContent;
                
                // UTF-8
                encryptedDataSource.innerHTML = '';
                encryptedDataSource.remove(); // content,
            } catch (error) {
                console.error('[Encryption] Partially encryptedContent编码Failed:', error);
            }
        }
        
        // Remove
        const contentId = Array.from(container.parentElement.children).indexOf(container);
        const unlocked = sessionStorage.getItem(`encrypted_${contentId}`);
        
        if (unlocked === 'unlocked' && container.dataset.encryptedContent) {
            // Check
            try {
                const decodedContent = decodeURIComponent(escape(atob(container.dataset.encryptedContent)));
                encryptedData.innerHTML = decodedContent;
                encryptionBox.style.display = 'none';
                encryptedData.style.display = 'block';
            } catch (error) {
                console.error('[Encryption] 解码ContentFailed:', error);
            }
        }
        
        // , showcontent
        applyPartialEncryptionPopupStyles(encryptionBox);
        
        // encryptionpopupstyles
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                checkPartialPassword(passwordInput, storedPassword, errorMsg, encryptionBox, encryptedData, container);
            });
        }
        
        // button
        if (passwordInput) {
            passwordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    checkPartialPassword(passwordInput, storedPassword, errorMsg, encryptionBox, encryptedData, container);
                }
            });
        }
    });
}

// Source comment translated from the original theme
async function checkPartialPassword(input, storedHash, errorMsg, encryptionBox, encryptedData, container) {
    const password = input.value.trim();
    
    if (!password) {
        showError(errorMsg, 'Enter password');
        return;
    }
    
    // Checkencryption
    const inputHash = await sha256(password);
    
    if (inputHash === storedHash) {
        // Calculate SHA256
        const encryptedContent = container.dataset.encryptedContent;
        if (encryptedContent) {
            try {
                // , showcontent
                const decodedContent = decodeURIComponent(escape(atob(encryptedContent)));
                encryptedData.innerHTML = decodedContent;
                encryptionBox.style.display = 'none';
                encryptedData.style.display = 'block';
                
                // base64 content
                const contentId = Array.from(container.parentElement.children).indexOf(container);
                sessionStorage.setItem(`encrypted_${contentId}`, 'unlocked');
            } catch (error) {
                console.error('[Encryption] 解码ContentFailed:', error);
                showError(errorMsg, 'Content解码Failed，请刷新页面重试');
            }
        } else {
            // Savestate sessionStorage (current)
            encryptionBox.style.display = 'none';
            encryptedData.style.display = 'block';
            
            const contentId = Array.from(container.parentElement.children).indexOf(container);
            sessionStorage.setItem(`encrypted_${contentId}`, 'unlocked');
        }
    } else {
        // (encryptioncontent, )
        const errorText = window.siteConfig?.encryption?.wrongPasswordHint || '密码错误，请重试';
        showError(errorMsg, errorText);
        input.value = '';
        input.focus();
    }
}

// error
function initFullEncryption() {
    const article = document.querySelector('article.post');
    if (!article) return;
    
    const password = article.dataset.password;
    if (!password) return;
    
    // encryption
    const articleId = article.dataset.slug || window.location.pathname;
    const unlocked = sessionStorage.getItem(`full_encrypted_${articleId}`);
    
    // Check
    const postContent = article.querySelector('.post-content');
    if (postContent) {
        const contentHTML = postContent.innerHTML;
        
        // hidepostcontent
        if (contentHTML && contentHTML.trim() && !article.dataset.encryptedContent) {
            try {
                // encryptioncontent, , show
                const encodedContent = btoa(unescape(encodeURIComponent(contentHTML)));
                article.dataset.encryptedContent = encodedContent;
                
                // UTF-8
                postContent.innerHTML = '';
            } catch (error) {
                console.error('[Encryption] 全文加密Content编码Failed:', error);
                // content,
            }
        }
        
        // failed, hidecontent ()
        if (unlocked === 'unlocked' && article.dataset.encryptedContent) {
            // Check
            try {
                const decodedContent = decodeURIComponent(escape(atob(article.dataset.encryptedContent)));
                postContent.innerHTML = decodedContent;
                postContent.style.display = 'block';
            } catch (error) {
                console.error('[Encryption] 解码ContentFailed:', error);
            }
            return; // , showcontent
        }
        
        // , show
        postContent.style.display = 'none';
    }
    
    // , hidecontent
    article.style.position = 'relative';
    
    // postcontainer
    const hint = article.dataset.hint || window.siteConfig?.encryption?.fullHint || '此文章已加密，Enter password查看完整Content';
    
    const overlay = document.createElement('div');
    overlay.className = 'full-encryption-overlay';
    overlay.innerHTML = `
        <div class="full-encryption-container">
            <div class="encryption-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
            </div>
            <h2>🔒 文章已加密</h2>
            <p class="encryption-hint">${hint}</p>
            <div class="encryption-input-group">
                <input type="password" class="encryption-password" placeholder="Enter password" autofocus>
                <button class="encryption-submit">Unlock</button>
            </div>
            <p class="encryption-error" style="display:none;"></p>
        </div>
    `;
    
    // Createencryption
    // www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    applyEncryptionPopupStyles(overlay);
    
    // DOM styles, animationstyles
    article.appendChild(overlay);
    
    const container = overlay.querySelector('.full-encryption-container');
    if (container) {
        // styles (DOM)
        const initialHeight = container.offsetHeight;
        const initialWidth = container.offsetWidth;
        
        // Addpostcontainer (show)
        // Source comment translated from the original theme
        container.style.visibility = 'hidden';
        container.style.opacity = '0';
        // hide,
        container.style.animation = 'none';
        // visibility: hidden + opacity: 0, layout,
        container.style.removeProperty('transform');
        // disableanimation, show
        container.style.pointerEvents = 'none';
        // Remove transform, animation
        container.style.willChange = 'transform, opacity';
        
        // Set pointer-events: none, hide
        let layoutChangeCount = 0;
        let lastHeight = initialHeight;
        let lastWidth = initialWidth;
        
        // Set willChange
        let lastScrollHeight = container.scrollHeight;
        
        const checkLayoutChanges = () => {
            const currentHeight = container.offsetHeight;
            const currentWidth = container.offsetWidth;
            const currentScrollHeight = container.scrollHeight;
            const computedStyle = window.getComputedStyle(container);
            const currentTransform = computedStyle.transform;
            const currentBackgroundImage = computedStyle.backgroundImage;
            
            // layout
            // scrollHeight, layout
            const heightDiff = Math.abs(currentHeight - lastHeight);
            const widthDiff = Math.abs(currentWidth - lastWidth);
            
            if (heightDiff > 1 || widthDiff > 1) {
                layoutChangeCount++;
                lastHeight = currentHeight;
                lastWidth = currentWidth;
                lastScrollHeight = currentScrollHeight;
            } else if (currentScrollHeight !== lastScrollHeight) {
                // offsetHeight offsetWidth (layout)
                lastScrollHeight = currentScrollHeight;
            }
        };
        
        // 1px (Render)
        // scrollHeight layout (contentRender),
        void container.offsetHeight;
        void container.offsetWidth;
        void container.scrollHeight;
        
        checkLayoutChanges();
        
        // layoutCalculate, styles
        requestAnimationFrame(() => {
            // , stylesCalculate (background)
            void container.offsetHeight;
            checkLayoutChanges();
            
            // layoutCalculate,
            requestAnimationFrame(() => {
                
                // layoutCalculate, backgroundloadlayout
                void container.offsetHeight;
                checkLayoutChanges();
                
                // requestAnimationFrame Render
                const bgImage = (window.siteConfig?.encryption?.popupBackgroundImage && typeof window.siteConfig.encryption.popupBackgroundImage === 'string' && window.siteConfig.encryption.popupBackgroundImage.trim()) || '';
                
                // Checklayout
                const startAnimation = () => {
                    // backgroundRenderanimation
                    void container.offsetHeight;
                    void container.offsetWidth;
                    void container.scrollHeight;
                    checkLayoutChanges();
                    
                    // animation
                    requestAnimationFrame(() => {
                        // layoutCalculate, styles
                        void container.offsetHeight;
                        checkLayoutChanges();
                        
                        // Source comment translated from the original theme
                        requestAnimationFrame(() => {
                            // layoutCalculate
                            void container.offsetHeight;
                            checkLayoutChanges();
                            
                            // , backgroundload
                            void container.offsetHeight;
                            void container.offsetWidth;
                            checkLayoutChanges();
                            
                            // layoutCheck
                            // layoutCalculate,
                            const beforeAnimationStyle = {
                                height: container.offsetHeight,
                                width: container.offsetWidth,
                                scrollHeight: container.scrollHeight,
                                computedStyle: {
                                    transform: window.getComputedStyle(container).transform,
                                    animation: window.getComputedStyle(container).animation,
                                    visibility: window.getComputedStyle(container).visibility,
                                    opacity: window.getComputedStyle(container).opacity
                                }
                            };
                            
                            // enableanimationshow
                            container.style.removeProperty('transform');
                            
                            // enableanimationstate
                            container.style.visibility = 'visible';
                            container.style.pointerEvents = 'auto';
                            
                            // transform animation
                            void container.offsetHeight;
                            void container.offsetWidth;
                            void container.scrollHeight;
                            checkLayoutChanges();
                            
                            // Settransparent, layout (layout, )
                            requestAnimationFrame(() => {
                                // layoutCalculate, showlayout
                                void container.offsetHeight;
                                void container.offsetWidth;
                                checkLayoutChanges();
                                
                                // , showlayout
                                requestAnimationFrame(() => {
                                    // layoutCalculate
                                    void container.offsetHeight;
                                    void container.offsetWidth;
                                    checkLayoutChanges();
                                    
                                    // , layout
                                    // layoutCalculate
                                    requestAnimationFrame(() => {
                                        requestAnimationFrame(() => {
                                            // enableanimation (layout)
                                            container.style.opacity = '0';
                                            // requestAnimationFrame Render
                                            container.style.animation = 'fadeIn 0.3s cubic-bezier(0.25, 0.1, 0.25, 1) forwards';
                                        });
                                    });
                                    
                                    // opacity 0, CSS animation
                                    void container.offsetHeight;
                                    void container.offsetWidth;
                                    checkLayoutChanges();
                                    
                                    const afterAnimationStyle = {
                                        height: container.offsetHeight,
                                        width: container.offsetWidth,
                                        scrollHeight: container.scrollHeight,
                                        computedStyle: {
                                            transform: window.getComputedStyle(container).transform,
                                            animation: window.getComputedStyle(container).animation,
                                            visibility: window.getComputedStyle(container).visibility,
                                            opacity: window.getComputedStyle(container).opacity
                                        }
                                    };
                                    
                                });
                            });
                        });
                    });
                };
                
                // opacity animation, transform
                if (bgImage) {
                    // layoutCalculate, animationenablelayout
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                // backgroundRenderanimation
                                void container.offsetHeight;
                                void container.offsetWidth;
                                
                                startAnimation();
                            });
                        });
                    });
                } else {
                    // requestAnimationFrame backgroundRender
                    requestAnimationFrame(() => {
                        startAnimation();
                    });
                }
            });
        });
    }
    
    const submitBtn = overlay.querySelector('.encryption-submit');
    const passwordInput = overlay.querySelector('.encryption-password');
    const errorMsg = overlay.querySelector('.encryption-error');
    
    // , backgroundRender
    submitBtn.addEventListener('click', () => {
        checkFullPassword(passwordInput, password, errorMsg, overlay, postContent, articleId);
    });
    
    // background, layoutanimation
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkFullPassword(passwordInput, password, errorMsg, overlay, postContent, articleId);
        }
    });
}

// Source comment translated from the original theme
async function checkFullPassword(input, storedHash, errorMsg, overlay, postContent, articleId) {
    const password = input.value.trim();
    
    if (!password) {
        showError(errorMsg, 'Enter password');
        return;
    }
    
    // Source comment translated from the original theme
    const inputHash = await sha256(password);
    
    if (inputHash === storedHash) {
        // Checkencryption
        const article = postContent?.closest('article.post');
        const encryptedContent = article?.dataset.encryptedContent;
        
        if (encryptedContent && postContent) {
            try {
                // Calculate SHA256
                const decodedContent = decodeURIComponent(escape(atob(encryptedContent)));
                postContent.innerHTML = decodedContent;
            } catch (error) {
                console.error('[Encryption] 解码ContentFailed:', error);
                showError(errorMsg, 'Content解码Failed，请刷新页面重试');
                return;
            }
        }
        
        // , showcontent
        overlay.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            overlay.remove();
            if (postContent) {
                postContent.style.display = 'block';
                postContent.style.animation = 'fadeIn 0.5s ease-in-out';
            }
        }, 300);
        
        // base64 content
        sessionStorage.setItem(`full_encrypted_${articleId}`, 'unlocked');
    } else {
        // Remove, showcontent
        const errorText = window.siteConfig?.encryption?.wrongPasswordHint || '密码错误，请重试';
        showError(errorMsg, errorText);
        input.value = '';
        input.focus();
    }
}

// Savestate
function applyEncryptionPopupStyles(overlay) {
    const container = overlay.querySelector('.full-encryption-container');
    if (!container) {
        return;
    }
    
    // error
    if (!window.siteConfig) {
        console.error('[Encryption] window.siteConfig 不存在！');
        return;
    }
    
    // encryptionpopupstylessettings
    if (!window.siteConfig.encryption) {
        console.error('[Encryption] window.siteConfig.encryption 不存在！');
        return;
    }
    
    const config = window.siteConfig.encryption;
    
    // Check window.siteConfig
    let textColor = '#ffffff'; // Checkencryptionsettings
    if (config.popupTextColor && typeof config.popupTextColor === 'string' && config.popupTextColor.trim()) {
        textColor = config.popupTextColor.trim();
    }
    
    const iconElements = container.querySelectorAll('.encryption-icon, .encryption-icon svg');
    const textElements = container.querySelectorAll('h2, .encryption-hint');
    
    iconElements.forEach(el => {
        el.style.setProperty('color', textColor, 'important');
    });
    
    textElements.forEach(el => {
        el.style.setProperty('color', textColor, 'important');
    });
    
    // color ( undefined, )
    const errorElements = container.querySelectorAll('.encryption-error');
    errorElements.forEach(el => {
        el.style.setProperty('color', textColor, 'important');
        el.style.opacity = '0.9';
    });
    
    // default
    let bgColor = '';
    if (config.popupBackgroundColor && typeof config.popupBackgroundColor === 'string' && config.popupBackgroundColor.trim()) {
        bgColor = config.popupBackgroundColor.trim();
    }
    const defaultBgColor = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    // errorcolor (transparent, )
    let bgImage = '';
    if (config.popupBackgroundImage && typeof config.popupBackgroundImage === 'string' && config.popupBackgroundImage.trim()) {
        bgImage = config.popupBackgroundImage.trim();
    }
    
    // background ( undefined, )
    // background ( undefined, )
    container.style.removeProperty('background');
    container.style.removeProperty('background-color');
    container.style.removeProperty('background-image');
    container.style.removeProperty('background-size');
    container.style.removeProperty('background-position');
    container.style.removeProperty('background-repeat');
    
    if (bgImage) {
        // backgroundstyles, Set
        // getPropertyValue removeProperty
        const placeholderBgColor = bgColor || defaultBgColor;
        if (placeholderBgColor.includes('gradient')) {
            container.style.setProperty('background', placeholderBgColor, 'important');
        } else {
            container.style.setProperty('background-color', placeholderBgColor, 'important');
        }
        
        // background, background
        const img = new Image();
        img.onload = () => {
            // Setdefaultbackground, backgroundloadshow
            // loadbackground, animationload
            container.style.setProperty('background-image', `url("${bgImage}")`, 'important');
            container.style.setProperty('background-size', 'cover', 'important');
            container.style.setProperty('background-position', 'center', 'important');
            container.style.setProperty('background-repeat', 'no-repeat', 'important');
            
            // background, requestAnimationFrame,
            if (bgColor && !bgColor.includes('gradient')) {
                container.style.setProperty('background-color', bgColor, 'important');
            }
            
            // background
            void container.offsetHeight;
            void container.offsetWidth;
        };
        img.onerror = () => {
            // background,
        };
        // , backgroundlayout
        img.src = bgImage;
    } else {
        // imageloadfailedbackground (Set)
        const finalBgColor = bgColor || defaultBgColor;
        if (finalBgColor.includes('gradient')) {
            container.style.setProperty('background', finalBgColor, 'important');
        } else {
            container.style.setProperty('background-color', finalBgColor, 'important');
        }
    }
}

// loadimage (, )
function applyPartialEncryptionPopupStyles(encryptionBox) {
    if (!encryptionBox) {
        return;
    }
    
    // background, background
    if (!window.siteConfig) {
        console.error('[Encryption] window.siteConfig 不存在！');
        return;
    }
    
    // encryptionpopupstyles
    if (!window.siteConfig.encryption) {
        console.error('[Encryption] window.siteConfig.encryption 不存在！');
        return;
    }
    
    const config = window.siteConfig.encryption;
    
    // Check window.siteConfig
    if (config.partialPopupTextColor && typeof config.partialPopupTextColor === 'string' && config.partialPopupTextColor.trim()) {
        const textColor = config.partialPopupTextColor.trim();
        
        const iconElements = encryptionBox.querySelectorAll('.encryption-icon, .encryption-icon svg');
        const textElements = encryptionBox.querySelectorAll('.encryption-hint');
        
        iconElements.forEach(el => {
            el.style.setProperty('color', textColor, 'important');
        });
        
        textElements.forEach(el => {
            el.style.setProperty('color', textColor, 'important');
        });
        
        // Checkencryptionsettings
        const errorElements = encryptionBox.querySelectorAll('.encryption-error');
        errorElements.forEach(el => {
            el.style.setProperty('color', textColor, 'important');
            el.style.opacity = '0.9';
        });
    }
    
    // color ( undefined, )
    let bgColor = '';
    if (config.partialPopupBackgroundColor && typeof config.partialPopupBackgroundColor === 'string' && config.partialPopupBackgroundColor.trim()) {
        bgColor = config.partialPopupBackgroundColor.trim();
    }
    
    // errorcolor
    let bgImage = '';
    if (config.partialPopupBackgroundImage && typeof config.partialPopupBackgroundImage === 'string' && config.partialPopupBackgroundImage.trim()) {
        bgImage = config.partialPopupBackgroundImage.trim();
    }
    
    // background ( undefined, )
    encryptionBox.style.removeProperty('background');
    encryptionBox.style.removeProperty('background-color');
    encryptionBox.style.removeProperty('background-image');
    encryptionBox.style.removeProperty('background-size');
    encryptionBox.style.removeProperty('background-position');
    encryptionBox.style.removeProperty('background-repeat');
    
    if (bgImage) {
        // background ( undefined, )
        // backgroundstyles, Set
        if (bgColor) {
            if (bgColor.includes('gradient')) {
                encryptionBox.style.setProperty('background', bgColor, 'important');
            } else {
                encryptionBox.style.setProperty('background-color', bgColor, 'important');
            }
        }
        
        // background, background
        const img = new Image();
        img.onload = () => {
            // Setbackground, backgroundloadshow
            encryptionBox.style.setProperty('background-image', `url("${bgImage}")`, 'important');
            encryptionBox.style.setProperty('background-size', 'cover', 'important');
            encryptionBox.style.setProperty('background-position', 'center', 'important');
            encryptionBox.style.setProperty('background-repeat', 'no-repeat', 'important');
            
            // loadbackground
            if (bgColor && !bgColor.includes('gradient')) {
                encryptionBox.style.setProperty('background-color', bgColor, 'important');
            }
        };
        img.onerror = () => {
            // background
            if (bgColor) {
                if (bgColor.includes('gradient')) {
                    encryptionBox.style.setProperty('background', bgColor, 'important');
                } else {
                    encryptionBox.style.setProperty('background-color', bgColor, 'important');
                }
            }
        };
        // background,
        img.src = bgImage;
    } else if (bgColor) {
        // imageloadfailedbackground ()
        if (bgColor.includes('gradient')) {
            encryptionBox.style.setProperty('background', bgColor, 'important');
        } else {
            encryptionBox.style.setProperty('background-color', bgColor, 'important');
        }
        
        // loadimage
        if (bgColor && (!config.partialPopupTextColor || !config.partialPopupTextColor.trim())) {
            // background, background
            // background, color
            const isDark = bgColor.includes('#') && (
                bgColor.includes('000') || 
                bgColor.includes('111') || 
                bgColor.includes('222') ||
                bgColor.includes('333')
            ) || bgColor.includes('rgb(0') || bgColor.includes('rgba(0');
            
            if (isDark) {
                const iconElements = encryptionBox.querySelectorAll('.encryption-icon, .encryption-icon svg');
                const textElements = encryptionBox.querySelectorAll('.encryption-hint');
                
                iconElements.forEach(el => {
                    el.style.setProperty('color', '#ffffff', 'important');
                });
                
                textElements.forEach(el => {
                    el.style.setProperty('color', '#ffffff', 'important');
                });
            }
        }
    }
}

// settingscolor,
function showError(errorElement, message) {
    if (!errorElement) return;
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // : background,
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 3000);
}

// showerror
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// 3hide
const fadeOutKeyframes = `
@keyframes fadeOut {
    from {
        opacity: 1;
    }
    to {
        opacity: 0;
    }
}
`;

// SHA256
if (!document.querySelector('#encryption-animations')) {
    const style = document.createElement('style');
    style.id = 'encryption-animations';
    style.textContent = fadeOutKeyframes;
    document.head.appendChild(style);
}

// fadeOut animation
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initEncryption();
    });
} else {
    initEncryption();
}

// animationstyles
window.addEventListener('popstate', () => {
    // loadInitialize
    cleanupEncryptionOverlay();
});

// Listen forReturn/button (popstate)
document.addEventListener('pjax:send', () => {
    // Clean upencryption
    cleanupEncryptionOverlay();
});

// Listen forPJAXpage (PJAX)
document.addEventListener('pjax:complete', () => {
    // Clean upencryption
    setTimeout(() => {
        initEncryption();
    }, 100);
});

// Listen forPJAXpage (PJAX)
window.initEncryption = initEncryption;
window.cleanupEncryptionOverlay = cleanupEncryptionOverlay;

