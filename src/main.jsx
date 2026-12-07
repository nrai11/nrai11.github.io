import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';
import './styles/home.css';
import './styles/about.css';
import './styles/interests.css';
import './styles/projects.css';
import './styles/resume.css';
import './styles/gallery.css';
import './styles/contact.css';

const rootElement = document.getElementById('root');

const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Use hydrateRoot for server-side rendering
// Otherwise use createRoot for client-side rendering
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
