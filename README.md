# (≧∀≦) aike — Cutecore / Y2K Image Gallery UI

A lightweight, zero-dependency Single Page Application (SPA) image gallery inspired by Y2K and cutecore aesthetics. Built with semantic HTML5, CSS3 Flexbox, and modular Vanilla JavaScript (`script.js`)—zero frameworks, zero external libraries.

🔗 **Live Demo:** https://masyumaro2006.github.io/aike/

## Features
- **REST API Random Photo (`fetch` + `async/await`):** Fetches aesthetic artwork on demand from a public API with loading state handling and `try/catch` error fallback.
- **Zero-Reload SPA Navigation:** Instant client-side tab switching (`Главная`, `О нас`, `Загрузка фото`, `Контакты`).
- **Persistent `localStorage` Uploads:** Users can add new images with custom tags that persist across browser reloads.
- **Native `<dialog>` Lightbox:** Click any gallery card to inspect it in a lightweight modal popup.
- **Instant `alt`-Tag Search:** Real-time keyword lookup that smoothly scrolls (`scrollIntoView`) to the matching image and highlights it.

## Tech Stack
- Semantic HTML5 (`<dialog>`, `<nav>`, `<main>`, `<footer>`)
- CSS3 (Flexbox)
- Vanilla JavaScript (`script.js` — Fetch API, `async/await`, `localStorage`, DOM manipulation)
- GitHub Pages
