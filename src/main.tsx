import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import App from './App';
import { NOT_FOUND, routeFor } from './seo';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages hydrate. The 404 fallback (also served for unknown paths) and the dev server render fresh.
const route = routeFor(window.location.pathname);
const here = route === NOT_FOUND ? window.location.pathname : route.path;
if (root.hasChildNodes() && root.dataset.path === here) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
