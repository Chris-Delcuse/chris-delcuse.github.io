document.addEventListener('DOMContentLoaded', () => {

  // ========================================
  // 1. BOUTON THÈME
  // ========================================
  if (!document.querySelector('.theme-btn')) {
    const themeBtn = document.createElement('button');
    themeBtn.className = 'theme-btn';
    themeBtn.title = 'Changer de thème';
    themeBtn.innerHTML = '🌓';
    themeBtn.onclick = toggleTheme;
    document.body.prepend(themeBtn);
  }

  // ========================================
  // 2. INDICATEUR ONLINE / OFFLINE
  // ========================================
  let status = document.getElementById('online-status');

  if (!status) {
    status = document.createElement('div');
    status.id = 'online-status';
    document.body.prepend(status);
  }

  function updateOnlineStatus() {
    if (navigator.onLine) {
      status.textContent = '● On line';
      status.className = 'online';
    } else {
      status.textContent = '● Off line';
      status.className = 'offline';
    }
  }

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  updateOnlineStatus(); // appel initial

  // ========================================
  // 3. NAVIGATION
  // ========================================
  if (!document.querySelector('.main-nav')) {
    const nav = document.createElement('nav');
    nav.className = 'main-nav';
    nav.setAttribute('data-nav-enabled', 'false'); // ← mode développement

    nav.innerHTML = `
      <a href="/" class="nav-item" data-page="home">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">Home</span>
      </a>
      <a href="/exp.html" class="nav-item" data-page="exp">
        <span class="nav-icon">📄</span>
        <span class="nav-label">Experience</span>
      </a>
      <a href="/gallery.html" class="nav-item" data-page="gallery">
        <span class="nav-icon">🖼</span>
        <span class="nav-label">Gallery</span>
      </a>
      <a href="/media.html" class="nav-item" data-page="media">
        <span class="nav-icon">▶️</span>
        <span class="nav-label">Media</span>
      </a>
      <a href="/pub.html" class="nav-item" data-page="pub">
        <span class="nav-icon">📰</span>
        <span class="nav-label">Publications</span>
      </a>
      <a href="/contact.html" class="nav-item" data-page="contact">
        <span class="nav-icon">📧</span>
        <span class="nav-label">Contact</span>
      </a>
    `;

    document.body.appendChild(nav);
  }

  // ========================================
  // 4. ACTIVE LA PAGE COURANTE
  // ========================================
  const path = window.location.pathname;
  let current = 'home';

  if (path.includes('exp')) current = 'exp';
  else if (path.includes('gallery')) current = 'gallery';
  else if (path.includes('media')) current = 'media';
  else if (path.includes('pub')) current = 'pub';
  else if (path.includes('contact')) current = 'contact';

  const active = document.querySelector(`.nav-item[data-page="${current}"]`);
  if (active) active.classList.add('active');

});
