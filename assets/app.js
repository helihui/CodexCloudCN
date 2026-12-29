import { NAV_GROUPS, DOCS } from './data.js';
import { renderBuilderHtml, bindBuilderEvents, renderChecklistHtml, bindChecklistEvents } from './tools.js';

const READ_KEY = 'codex_cloud_cn_read_v1';
const THEME_KEY = 'codex_cloud_cn_theme_v1';

const flatDocs = NAV_GROUPS.flatMap((g) => g.items.map((id) => ({ group: g.title, ...DOCS[id] })));

let readSet = new Set();
try {
  readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]'));
} catch {
  readSet = new Set();
}

const $article = document.getElementById('doc-article');
const $pager = document.getElementById('doc-pager');
const $sidebarNav = document.getElementById('sidebar-nav');
const $sidebar = document.getElementById('sidebar');
const $backdrop = document.getElementById('sidebar-backdrop');
const $toc = document.getElementById('page-toc');
const $toast = document.getElementById('toast');
const $searchModal = document.getElementById('search-modal');
const $searchInput = document.getElementById('search-input');
const $searchResults = document.getElementById('search-results');

let toastTimer = null;
function showToast(msg) {
  $toast.textContent = msg;
  $toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $toast.hidden = true;
  }, 2200);
}

// 主题
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
}

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'dark' || savedTheme === 'light') {
  applyTheme(savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyTheme('dark');
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

// 移动端侧边栏
function closeSidebar() {
  $sidebar.classList.remove('open');
  $backdrop.classList.remove('open');
}

document.getElementById('menu-toggle').addEventListener('click', () => {
  $sidebar.classList.toggle('open');
  $backdrop.classList.toggle('open');
});
$backdrop.addEventListener('click', closeSidebar);

// 左侧导航与进度
function renderSidebar(activeId) {
  const checkSvg = `<svg class="nav-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  $sidebarNav.innerHTML = NAV_GROUPS.map((group) => `
    <div class="nav-group">
      <div class="nav-group-title">${group.title}</div>
      ${group.items.map((id) => {
        const doc = DOCS[id];
        const cls = ['nav-item'];
        if (id === activeId) cls.push('active');
        if (readSet.has(id)) cls.push('visited');
        return `<a href="#${id}" class="${cls.join(' ')}"><span>${doc.title}</span>${checkSvg}</a>`;
      }).join('')}
    </div>
  `).join('');

  const total = flatDocs.length;
  const done = flatDocs.filter((d) => readSet.has(d.id)).length;
  document.getElementById('read-progress-text').textContent = `${done} / ${total}`;
  document.getElementById('read-progress-bar').style.width = `${Math.round((done / total) * 100)}%`;

  // 顶部导航高亮
  document.querySelectorAll('.header-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === activeId);
  });
}

// 右侧本页目录
let headingObserver = null;
function buildToc() {
  if (headingObserver) headingObserver.disconnect();
  const headings = Array.from($article.querySelectorAll('h2, h3')).filter((h) => h.textContent.trim().length > 0);
  if (headings.length === 0) {
    $toc.innerHTML = '<span style="padding-left:12px;font-size:12px;color:var(--fg-subtle);">本页无子标题</span>';
    return;
  }

  headings.forEach((h, i) => {
    if (!h.id) h.id = `sec-${i}`;
  });

  const tocTargets = headings.filter((h) => h.tagName === 'H2').length > 0
    ? headings.filter((h) => h.tagName === 'H2')
    : headings.filter((h) => h.tagName === 'H3');

  $toc.innerHTML = tocTargets
    .map((h) => `<a class="toc-link" href="#${location.hash.replace(/^#/, '').split('?')[0]}" data-target="${h.id}">${h.textContent.trim()}</a>`)
    .join('');

  $toc.querySelectorAll('.toc-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  headingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        $toc.querySelectorAll('.toc-link').forEach((el) => {
          el.classList.toggle('active', el.dataset.target === entry.target.id);
        });
      }
    });
  }, { rootMargin: '-80px 0px -70% 0px' });

  tocTargets.forEach((h) => headingObserver.observe(h));
}

// 渲染当前文档
function renderDoc(rawId) {
  const id = DOCS[rawId] ? rawId : 'overview';
  const doc = DOCS[id];
  const idx = flatDocs.findIndex((d) => d.id === id);
  const groupTitle = idx >= 0 ? flatDocs[idx].group : '';

  readSet.add(id);
  localStorage.setItem(READ_KEY, JSON.stringify(Array.from(readSet)));

  const sourceBadge = doc.sourceUrl
    ? `<a class="doc-source-badge" href="${doc.sourceUrl}" target="_blank" rel="noopener noreferrer">↗ 官方原文：${doc.sourceLabel || '查看'}</a>`
    : '';

  let bodyHtml = doc.html || '';
  if (id === 'builder') bodyHtml += renderBuilderHtml();
  if (id === 'checklist') bodyHtml += renderChecklistHtml();

  $article.innerHTML = `
    <div class="doc-hero">
      <div class="doc-breadcrumb">
        <span>${groupTitle}</span>
        ${sourceBadge}
      </div>
      <h1>${doc.title}</h1>
      <p class="doc-lead">${doc.summary}</p>
    </div>
    ${bodyHtml}
  `;

  if (id === 'builder') bindBuilderEvents($article, showToast);
  if (id === 'checklist') bindChecklistEvents($article, showToast);

  // 上一篇 / 下一篇
  const prev = idx > 0 ? flatDocs[idx - 1] : null;
  const next = idx < flatDocs.length - 1 ? flatDocs[idx + 1] : null;
  $pager.innerHTML = `
    ${prev ? `<a class="pager-link prev" href="#${prev.id}"><span class="pager-label">← 上一篇</span><span class="pager-title">${prev.title}</span></a>` : '<div></div>'}
    ${next ? `<a class="pager-link next" href="#${next.id}"><span class="pager-label">下一篇 →</span><span class="pager-title">${next.title}</span></a>` : '<div></div>'}
  `;

  document.title = `${doc.title} — CodexCloudCN`;
  renderSidebar(id);
  buildToc();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// 代码复制代理
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('.copy-btn');
  if (!btn) return;
  let text = '';
  if (btn.dataset.copyTarget) {
    text = document.getElementById(btn.dataset.copyTarget)?.textContent || '';
  } else {
    text = btn.closest('.code-block')?.querySelector('pre code')?.textContent || '';
  }
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = '已复制';
    showToast('代码已复制到剪贴板');
    setTimeout(() => { btn.textContent = old; }, 1400);
  } catch {
    showToast('复制失败，请手动复制');
  }
});

// 搜索弹窗
function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const searchIndex = flatDocs.map((d) => ({
  id: d.id,
  group: d.group,
  title: d.title,
  summary: d.summary,
  plain: `${d.title} ${d.summary} ${stripHtml(d.html || '')}`.toLowerCase()
}));

function openSearch() {
  $searchModal.hidden = false;
  $searchInput.value = '';
  renderSearch('');
  setTimeout(() => $searchInput.focus(), 10);
}

function closeSearch() {
  $searchModal.hidden = true;
}

function renderSearch(query) {
  const q = query.trim().toLowerCase();
  const list = q
    ? searchIndex.filter((item) => item.plain.includes(q))
    : searchIndex.slice(0, 8);

  if (list.length === 0) {
    $searchResults.innerHTML = `<div class="search-empty">未找到包含「${query}」的章节</div>`;
    return;
  }

  $searchResults.innerHTML = list.map((item) => {
    let snippet = item.summary;
    if (q) {
      const pos = item.plain.indexOf(q);
      if (pos > 20) {
        snippet = '…' + item.plain.slice(pos - 20, pos + 70) + '…';
      }
    }
    return `
      <a class="search-item" href="#${item.id}">
        <div class="search-item-meta">${item.group}</div>
        <div class="search-item-title">${item.title}</div>
        <div class="search-item-snippet">${snippet}</div>
      </a>
    `;
  }).join('');

  $searchResults.querySelectorAll('.search-item').forEach((a) => {
    a.addEventListener('click', () => closeSearch());
  });
}

document.getElementById('search-trigger').addEventListener('click', openSearch);
document.getElementById('search-close').addEventListener('click', closeSearch);
$searchModal.addEventListener('click', (e) => {
  if (e.target === $searchModal) closeSearch();
});
$searchInput.addEventListener('input', (e) => renderSearch(e.target.value));

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
  } else if (e.key === 'Escape' && !$searchModal.hidden) {
    closeSearch();
  }
});

// Hash 路由
function handleHash() {
  const hash = location.hash.replace(/^#/, '') || 'overview';
  renderDoc(hash);
}

window.addEventListener('hashchange', handleHash);
handleHash();
