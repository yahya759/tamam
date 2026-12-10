import {createRoot} from 'react-dom/client';
import '@fontsource/readex-pro/400.css';
import '@fontsource/readex-pro/500.css';
import '@fontsource/readex-pro/600.css';
import '@fontsource/readex-pro/700.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import './index.css';
import { initAnalytics } from './lib/analytics';

initAnalytics();

const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
const mount = document.getElementById('root')!;

// The CRO landing page is a standalone page: don't ship the main site's code to it.
if (path === '/cro') {
  import('./pages/CroPage').then(({ CroPage }) => createRoot(mount).render(<CroPage />));
} else {
  import('./Root').then(({ Root }) => createRoot(mount).render(<Root />));
}
