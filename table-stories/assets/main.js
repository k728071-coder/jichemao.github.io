// 文章分類篩選
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('.card[data-category]').forEach(card => {
      card.hidden = filter !== '全部' && card.dataset.category !== filter;
    });
    const status = document.querySelector('#filter-status');
    if (status) {
      status.textContent = `顯示 ${document.querySelectorAll('.card:not([hidden])').length} 篇文章`;
    }
  });
});

// 直接嵌入影片：從 videos.js 依 data-video 取得正式 Reel 網址。
// 此檔案由 defer 載入，且必須排在 videos.js 之後。
document.querySelectorAll('.fb-video-container[data-video]').forEach(container => {
  const raw = typeof FACEBOOK_VIDEOS !== 'undefined'
    ? FACEBOOK_VIDEOS[container.dataset.video]
    : null;

  let url;
  try {
    url = new URL(raw);
    if (url.protocol !== 'https:' || !['facebook.com', 'www.facebook.com', 'm.facebook.com'].includes(url.hostname)) {
      container.hidden = true;
      return;
    }
  } catch {
    container.hidden = true;
    return;
  }

  const iframe = document.createElement('iframe');
  iframe.title = document.querySelector('article h1')?.textContent || '機車貓 Facebook 料理影片';
  iframe.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.loading = 'lazy';
  iframe.src = 'https://www.facebook.com/plugins/video.php?href=' +
    encodeURIComponent(url.href) + '&show_text=false&width=400';
  container.replaceChildren(iframe);

  // 若 Facebook 阻擋內嵌播放，訪客仍可開啟原始影片。
  const fallback = document.createElement('a');
  fallback.className = 'fb-video-fallback';
  fallback.href = url.href;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = '若影片無法播放，請前往 Facebook 觀看 ↗';
  container.after(fallback);
});
