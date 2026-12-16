const article = document.querySelector('#article');
const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

function slugFromLocation() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('slug')) return params.get('slug');
  const m = window.location.pathname.match(/^\/blog\/([^\/]+)\/?$/);
  if (m && m[1] && m[1] !== 'index.html') return decodeURIComponent(m[1].replace(/\.html$/, ''));
  return null;
}

function renderParagraphs(content) {
  return String(content || '').split(/\n\s*\n/).filter(Boolean).map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, '<br />')}</p>`).join('');
}

function renderAffiliateTools(post, catalog) {
  const tools = (post.affiliateTools || []).map((key) => catalog[key]).filter(Boolean);
  if (!tools.length) return '';
  return `<aside class="article-tools" aria-label="Tools mentioned in this article"><p class="eyebrow">Tools worth evaluating</p><div class="article-tool-grid">${tools.map((tool) => {
    const isAffiliate = Boolean(tool.affiliateUrl);
    const href = isAffiliate ? tool.affiliateUrl : tool.productUrl;
    const label = isAffiliate ? `Explore ${tool.name}` : `Visit ${tool.name} official site`;
    const rel = isAffiliate ? 'nofollow sponsored noopener noreferrer' : 'noopener noreferrer';
    return `<a href="${escapeHtml(href)}" target="_blank" rel="${rel}"><strong>${escapeHtml(tool.name)}</strong><span>${escapeHtml(tool.category)}</span><small>${escapeHtml(label)} ↗</small></a>`;
  }).join('')}</div></aside>`;
}

async function loadArticle() {
  const slug = slugFromLocation();
  if (document.body && document.body.dataset && document.body.dataset.staticArticle === '1') {
    if (slug && window.location.search.includes('slug=')) {
      history.replaceState(null, '', `/blog/${encodeURIComponent(slug)}`);
    }
    return;
  }
  if (!slug) return;
  // Server already rendered the full article (sections, FAQ, related links): never replace it
  // with the thin client render, which search engines would then see after JavaScript runs.
  if (article && article.querySelector('h1') && article.querySelector('h2')) {
    if (window.location.search.includes('slug=')) history.replaceState(null, '', `/blog/${encodeURIComponent(slug)}`);
    return;
  }
  if (window.location.search.includes('slug=') && (window.location.pathname === '/blog' || window.location.pathname === '/blog.html' || window.location.pathname === '/blog/')) {
    window.location.replace(`/blog/${encodeURIComponent(slug)}`);
    return;
  }
  if (!article) return;
  article.hidden = false;
  try {
    const [postsResponse, catalogResponse, editorialResponse] = await Promise.all([
      fetch('/blog-posts.json', { cache: 'no-store' }),
      fetch('/affiliate-links.json', { cache: 'no-store' }),
      fetch('/affiliate-articles.json', { cache: 'no-store' })
    ]);
    const posts = [...await editorialResponse.json(), ...await postsResponse.json()];
    const catalog = await catalogResponse.json();
    const post = posts.find((item) => item.slug === slug || item.id === slug);
    if (!post) throw new Error('Article not found');
    const canonical = `https://pratikbajoria.com/blog/${encodeURIComponent(post.slug)}`;
    document.title = `${post.title} — Pratik Bajoria`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', post.excerpt || 'Practical writing on implementing AI inside real businesses.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('#article-schema')?.remove();
    const articleSchema = document.createElement('script');
    articleSchema.id = 'article-schema';
    articleSchema.type = 'application/ld+json';
    articleSchema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt || '',
      datePublished: post.date || undefined,
      dateModified: post.date || undefined,
      author: { '@type': 'Person', name: 'Pratik Bajoria', url: 'https://pratikbajoria.com/#person' },
      publisher: { '@type': 'Person', name: 'Pratik Bajoria' },
      mainEntityOfPage: canonical,
      keywords: post.keywords || []
    });
    document.head.appendChild(articleSchema);
    article.innerHTML = `<p class="eyebrow">${escapeHtml(post.category || 'AI implementation')} · ${escapeHtml(post.date || '')} · ${escapeHtml(post.readTime || 7)} min read</p><h1>${escapeHtml(post.title)}</h1><p class="article-dek">${escapeHtml(post.excerpt || '')}</p><div class="article-body">${renderParagraphs(post.content)}</div>${renderAffiliateTools(post, catalog)}<div class="article-sources"><h2>Sources and further reading</h2>${(post.sources || []).map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title || source.url)} ↗</a>`).join('')}</div>`;
  } catch {
    article.innerHTML = '<p class="eyebrow">Insight unavailable</p><h1>This article could not be loaded.</h1><p class="article-dek">Return to the insights index and try another article.</p><p><a class="button button-dark" href="/blog">Return to insights <span>↗</span></a></p>';
  }
}

async function refreshBlogIndexDate() {
  const dateNode = document.querySelector('#blog-index-updated');
  if (!dateNode) return;
  try {
    const response = await fetch('/blog-posts.json', { cache: 'no-store' });
    if (!response.ok) return;
    const posts = await response.json();
    const latest = posts.map((post) => post.date).filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date || '')).sort().at(-1);
    if (!latest) return;
    dateNode.dateTime = latest;
    dateNode.textContent = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    }).format(new Date(`${latest}T00:00:00Z`));
  } catch {
    // Keep the server-rendered date if the feed cannot be read.
  }
}

loadArticle();
refreshBlogIndexDate();
