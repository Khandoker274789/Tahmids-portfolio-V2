import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import NotFound from './components/NotFound.jsx';
import './styles.css';

// Accept both the local root and the GitHub Pages project base path.
const base = import.meta.env.BASE_URL;
const isHome = [base, `${base}index.html`].includes(window.location.pathname);
createRoot(document.getElementById('root')).render(isHome ? <App /> : <NotFound />);
