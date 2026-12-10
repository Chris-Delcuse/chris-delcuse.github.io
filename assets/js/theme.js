function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  // On force la mise à jour de TOUTES les meta theme-color
  const color = theme === 'dark' ? '#000000' : '#f5f5f7';

  // 1. Meta sans media
  let meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = color;

  // 2. On met aussi à jour celles avec media (au cas où)
  document.querySelectorAll('meta[name="theme-color"][media]').forEach(m => {
    m.content = color;
  });
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(current === 'light' ? 'dark' : 'light');
}

// Au chargement
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(saved || (prefersDark ? 'dark' : 'light'));
