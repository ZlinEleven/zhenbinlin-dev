import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './index.css';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production HTML is prerendered (see scripts/build.js); the dev server starts empty.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
