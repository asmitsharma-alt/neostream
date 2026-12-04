import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './ErrorBoundary.tsx';
import './index.css';

const root = document.getElementById('root');
if (!root) {
  document.body.textContent = 'Fatal: #root element not found. The app cannot mount.';
  throw new Error('Root element #root is missing from the document.');
}

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
