import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { applyTheme, loadTheme } from './lib/theme';
import './index.css';

// Applique le thème avant le premier rendu pour éviter un flash de couleur.
applyTheme(loadTheme());

// Met à jour le service worker automatiquement quand une nouvelle version est publiée.
registerSW({ immediate: true });

const container = document.getElementById('root');
if (!container) throw new Error('Élément #root introuvable');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
