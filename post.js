const POSTS_URL = 'data/posts.json';

async function loadPost() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');

  if (!postId) {
    showError('未指定文章 ID。');
    return;
  }

  try {
    const res = await fetch(POSTS_URL);
    const data = await res.json();
    const post = data.posts.find(p => p.id === postId);

    if (!post) {
      showError('文章未找到。');
      return;
    }

    renderPost(post);
  } catch (err) {
    showError('文章加载失败，请稍后再试。');
  }
}

function renderPost(post) {
  document.title = post.title + ' — 我的博客';

  document.getElementById('post-title').textContent = post.title;
  document.getElementById('post-date').textContent = formatDate(post.date);

  const tagsContainer = document.getElementById('post-tags');
  tagsContainer.innerHTML = post.tags.map(t =>
    '<span class="tag" data-tag="' + t + '">' + t + '</span>'
  ).join('');

  const contentDiv = document.getElementById('post-content');
  if (typeof marked !== 'undefined') {
    contentDiv.innerHTML = marked.parse(post.content);
  } else {
    contentDiv.innerHTML = post.content.replace(/\n/g, '<br>');
  }
}

function showError(msg) {
  document.querySelector('.post-header').style.display = 'none';
  document.getElementById('post-content').innerHTML =
    '<div class="empty-state"><p>' + msg + '</p><a href="index.html" class="back-link">\u2190 返回首页</a></div>';
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日';
}

document.addEventListener('DOMContentLoaded', loadPost);
