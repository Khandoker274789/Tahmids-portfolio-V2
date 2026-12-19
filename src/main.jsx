import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import NotFound from './components/NotFound.jsx';
import './styles.css';

// Any address other than "/" shows the 404 page
const isHome = ['/', '/index.html'].includes(window.location.pathname);
createRoot(document.getElementById('root')).render(isHome ? <App /> : <NotFound />);
