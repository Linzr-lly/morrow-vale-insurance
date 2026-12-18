import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts';
import './index.css';
import { I18nProvider } from './i18n';
import HomePage from './pages/HomePage';
import QuotePage from './pages/QuotePage';
import ClaimsPage from './pages/ClaimsPage';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element missing');

const page = rootEl.dataset.page || 'home';
const Page = page === 'quote' ? QuotePage : page === 'claims' ? ClaimsPage : HomePage;

createRoot(rootEl).render(
  <React.StrictMode>
    <I18nProvider>
      <Page />
    </I18nProvider>
  </React.StrictMode>,
);
