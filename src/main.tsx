import './i18n/config';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import RootProviders from './app/providers/RootProviders';
import { applyBaseDocumentStyles } from './theme/bootstrap';
import './lib/date';

applyBaseDocumentStyles();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootProviders>
      <App />
    </RootProviders>
  </StrictMode>,
);
