import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { Locale } from './rules/types';
import { App, type AppView } from './ui/App';
import './ui/styles/app.css';
import './ui/styles/print.css';

const pathname = window.location.pathname;
const initialLocale: Locale = pathname.startsWith('/nl') ? 'nl' : 'fr';
const initialView: AppView =
  pathname.includes('/a-propos') || pathname.includes('/over') ? 'about' : 'tool';

const rootEl = document.getElementById('root');

if (rootEl) {
  if (rootEl.hasChildNodes()) {
    hydrateRoot(
      rootEl,
      <StrictMode>
        <App initialLocale={initialLocale} initialView={initialView} />
      </StrictMode>,
    );
  } else {
    createRoot(rootEl).render(
      <StrictMode>
        <App initialLocale={initialLocale} initialView={initialView} />
      </StrictMode>,
    );
  }
}
