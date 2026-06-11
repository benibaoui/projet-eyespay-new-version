import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ToastContainer from './components/ui/ToastContainer';
import './styles.css';

function hideSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  // Minimum 1.4s pour que l'animation soit visible
  const elapsed = performance.now();
  const remaining = Math.max(0, 1400 - elapsed);
  setTimeout(() => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 500);
  }, remaining);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <ToastContainer />
    </BrowserRouter>
  </React.StrictMode>,
);

hideSplash();
