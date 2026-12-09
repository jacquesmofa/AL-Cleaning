import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Brand fonts, served from this site: Archivo (variable, width + weight) and Onest.
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/onest/latin-400.css';
import '@fontsource/onest/latin-500.css';
import '@fontsource/onest/latin-600.css';
import '@fontsource/onest/latin-700.css';
import './index.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// Every page is prerendered at build time; React takes over that HTML when it matches this address.
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && root.dataset.path === path) hydrateRoot(root, app);
else { root.replaceChildren(); createRoot(root).render(app); }
