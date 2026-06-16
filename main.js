const POSTS_URL = 'data/posts.json';

let allPosts = [];
let activeTag = null;

async function loadPosts() {
  try {
    const res = await fetch(POSTS_URL);
    const data = await res.json();
    allPosts = data.posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    renderTags(allPosts);
    renderPosts(allPosts);
  } catch (err) {
    document.getElementById('post-list').innerHTML =
      '<div class="empty-state"><p>文章加载失败，请稍后再试。</p></div>';
  }
}

function renderTags(posts) {
  const tagSet = new Set();
  posts.forEach(p => p.tags.forEach(t => tagSet.add(t)));
  const tags = Array.from(tagSet).sort();
  const container = document.getElementById('tag-filter');

  const allBtn = document.createElement('button');
  allBtn.className = 'tag-btn active';
  allBtn.textContent = '全部';
  allBtn.onclick = () => filterByTag(null);
  container.appendChild(allBtn);

  tags.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.textContent = tag;
    btn.onclick = () => filterByTag(tag);
    container.appendChild(btn);
  });
}

function filterByTag(tag) {
  activeTag = tag;
  document.querySelectorAll('.tag-btn').forEach(btn => {
    btn.classList.toggle('active',
      tag === null ? btn.textContent === '全部' : btn.textContent === tag);
  });

  const filtered = tag ? allPosts.filter(p => p.tags.includes(tag)) : allPosts;
  renderPosts(filtered);
}

function renderPosts(posts) {
  const container = document.getElementById('post-list');

  if (posts.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>没有找到相关文章。</p></div>';
    return;
  }

  container.innerHTML = posts.map(post => `
    <article class="post-card">
      <h2 class="post-card-title">
        <a href="post.html?id=${post.id}">${escapeHtml(post.title)}</a>
      </h2>
      <div class="post-card-meta">
        <time datetime="${post.date}">${formatDate(post.date)}</time>
      </div>
      <p class="post-card-summary">${escapeHtml(post.summary)}</p>
      <div class="post-card-tags">
        ${post.tags.map(t => `<span class="tag" data-tag="${t}">${t}</span>`).join('')}
      </div>
    </article>
  `).join('');

  container.querySelectorAll('.tag').forEach(el => {
    el.addEventListener('click', () => filterByTag(el.dataset.tag));
  });
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', loadPosts);
