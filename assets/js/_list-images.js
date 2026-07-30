// /list“image URL” <img>
// : `- https://xxx.com/a.png`, Markdown link/, imageRender.
(function () {
  const IMG_EXT_RE = /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i;

  function isImageUrl(url) {
    if (!url) return false;
    return IMG_EXT_RE.test(url.trim());
  }

  function stripTrailingPunct(text) {
    // // url
    return text.replace(/[)\].,;!?]+$/g, '').trim();
  }

  function normalizeQuotedUrl(url) {
    return String(url || '').trim().replace(/^["']|["']$/g, '');
  }

  function getOnlyText(li) {
    // “list URL”, link/
    return (li.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function convertLi(li) {
    if (!li || li.dataset.listImagesConverted === 'true') return;
    li.dataset.listImagesConverted = 'true';

    if (li.querySelector('img')) return; // Render

    const text = stripTrailingPunct(getOnlyText(li));
    if (isImageUrl(text)) {
      li.innerHTML = `<img src="${normalizeQuotedUrl(text)}" alt="" loading="lazy">`;
      return;
    }

    // Markdown URL <a href="...png">...</a>,
    const anchors = Array.from(li.querySelectorAll('a[href]'));
    if (anchors.length !== 1) return;

    const a = anchors[0];
    const href = stripTrailingPunct(a.getAttribute('href') || '');
    const anchorText = stripTrailingPunct((a.textContent || '').trim());

    if (!isImageUrl(href)) return;

    // anchor url ; ,
    if (anchorText !== href) return;

    li.innerHTML = `<img src="${normalizeQuotedUrl(href)}" alt="" loading="lazy">`;
  }

  function initListImages() {
    const lis = Array.from(
      document.querySelectorAll('article.post .post-content ul > li, article.post .post-content ol > li')
    );
    for (const li of lis) convertLi(li);
  }

  window.initListImages = initListImages;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initListImages);
  } else {
    initListImages();
  }
})();

