
const imagesContainer = document.querySelector('.images');

  // --- 1. Load Saved Photos from localStorage ---
  const savedPhotos = JSON.parse(localStorage.getItem('aike-photos') || '[]');
  savedPhotos.forEach(photo => appendImageCard(photo.src, photo.alt));

  function appendImageCard(src, alt) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    imagesContainer.appendChild(img);
  }

  // --- 2. Upload New Photo & Save to localStorage ---
  const uploadForm = document.getElementById('upload-form');
  uploadForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const src = document.getElementById('photo-url').value.trim();
    const alt = document.getElementById('photo-alt').value.trim();
    if (!src) return;

    appendImageCard(src, alt);
    savedPhotos.push({ src, alt });
    localStorage.setItem('aike-photos', JSON.stringify(savedPhotos));

    uploadForm.reset();
    switchTab('tab-home'); // Return to gallery to see the new image
  });

  // --- 3. Instant Tab Switching (No Page Reload) ---
  const navLinks = document.querySelectorAll('nav a');
  const tabViews = document.querySelectorAll('.tab-view');
  const routeMap = {
    '/': 'tab-home',
    '/about': 'tab-about',
    '/upload': 'tab-upload',
    '/contact': 'tab-contact'
  };

  function switchTab(targetId) {
    tabViews.forEach(view => {
      view.hidden = (view.id !== targetId);
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const path = link.getAttribute('href');
      if (routeMap[path]) switchTab(routeMap[path]);
    });
  });

  // --- 4. Lightbox Modal on Image Click ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  imagesContainer.addEventListener('click', function(e) {
    if (e.target.tagName === 'IMG') {
      lightboxImg.src = e.target.src;
      lightboxCaption.textContent = e.target.alt || '';
      lightbox.showModal();
    }
  });

  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close(); // Close when tapping outside image
  });

  // --- 5. Search by Image Alt Text (Works With Newly Added Photos Too) ---
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');

  searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    switchTab('tab-home');

    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    const allImages = document.querySelectorAll('.images img');
    let found = false;

    for (const img of allImages) {
      if ((img.alt || '').toLowerCase().includes(query)) {
        found = true;
        img.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        img.style.outline = '4px solid #ff1493';
        setTimeout(() => { img.style.outline = ''; }, 1500);
        break;
      }
    }

    if (!found) alert('Ничего не найдено по запросу: ' + searchInput.value);
  });

const randomBtn = document.getElementById('random-btn');

randomBtn.addEventListener('click', async function() {
  randomBtn.textContent = 'Загрузка...';
  randomBtn.disabled = true;

  try {

const apiUrl = 'https://' + 'nekos.best/api/v2/neko';
const response = await fetch(apiUrl);


    const data = await response.json();
    const item = data.results[0];

    appendImageCard(item.url, 'cutecore anime random ' + (item.artist_name || ''));
switchTab('tab-home');

    const newestImg = imagesContainer.lastElementChild;
    newestImg.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  } catch (err) {
    alert('Не удалось загрузить фото. Проверьте интернет.');
  } finally {
    randomBtn.textContent = '✨ Случайное фото';
    randomBtn.disabled = false;
  }
});