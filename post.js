const toggle = document.getElementById('theme-toggle');
const contentContainer = document.getElementById('content');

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

function getQueryParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

async function loadPost() {
  const slug = getQueryParam('slug');
  if (!slug) return;
  
  contentContainer.style.opacity = '0';
  contentContainer.style.transition = 'opacity 0.6s ease-in-out';
  
  const response = await fetch(`posts/${slug}.md`);
  const text = await response.text();
  

  contentContainer.innerHTML = marked.parse(text);
  

  setTimeout(() => {
    contentContainer.style.opacity = '1';
  }, 100); 
}

loadPost();