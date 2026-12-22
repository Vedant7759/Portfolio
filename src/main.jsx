import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './advanced.css';
import Lenis from 'lenis';
import { applyAccent, getSavedAccent } from './utils/site';

// Restore the visitor's accent theme before the first paint.
applyAccent(getSavedAccent());

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  window.lenis = lenis;

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
