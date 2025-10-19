const toggle = document.getElementById('theme-toggle');
const container = document.getElementById('posts');

const applyTheme = (isDark) => {
  document.body.classList.toggle('dark', isDark);
  toggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
};

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  applyTheme(true);
}

toggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
});

async function loadPosts() {
  const res = await fetch('posts.json');
  const posts = await res.json();
  
  posts.forEach((post, index) => {
    const div = document.createElement('div');
    div.addEventListener('click', () => {
        window.location.href = `post.html?slug=${post.slug}`;
    });
    
    div.className = 'post-item';
    div.innerHTML = `
      <h2><a href="post.html?slug=${post.slug}" onclick="event.stopPropagation()">${post.title}</a></h2>
      <span class="date">${post.date}</span>
      <p class="desc">${post.description}</p>
    `;
    container.appendChild(div);

 
    setTimeout(() => {
      div.classList.add('loaded');
    }, 150 + index * 100);
  });
}

loadPosts();