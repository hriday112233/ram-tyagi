
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (err: any) {
    console.error("Critical rendering error:", err);
    const errorDisplay = document.getElementById('error-display');
    if (errorDisplay) {
      errorDisplay.style.display = 'block';
      errorDisplay.innerHTML = `
        <div style="padding: 20px; border: 2px solid #ef4444; border-radius: 8px; background: #fee2e2;">
          <h1 style="color: #b91c1c; margin: 0 0 10px 0;">Mounting Error</h1>
          <p style="margin: 0; font-family: monospace;">${err?.message || 'The application failed to initialize.'}</p>
        </div>
      `;
    }
  }
} else {
  console.error("Critical: Root element 'root' not found in document.");
}
