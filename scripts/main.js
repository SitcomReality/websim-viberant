import { Router } from './router.js';
import { StateManager } from './state.js';
import { UIComponents } from './ui.js';

// Initialize core systems
const router = new Router();
const stateManager = new StateManager();
const ui = new UIComponents();

// Register routes
router.addRoute('home', '/', 'Home - Viberant', () => {
  return `<section class="hero">
    <h1>Welcome to Viberant</h1>
    <p>Your personal expression space</p>
  </section>`;
});

router.addRoute('posts', '/posts', 'Posts - Viberant', async () => {
  const posts = await stateManager.fetchPosts();
  return ui.renderPostList(posts);
});

// Handle initial load
router.navigate(window.location.pathname);

// Handle navigation events
document.addEventListener('click', (e) => {
  if (e.target.matches('.nav-link')) {
    e.preventDefault();
    router.navigate(e.target.pathname);
  }
});

// Update content on history changes
window.addEventListener('popstate', () => {
  router.navigate(window.location.pathname, false);
});