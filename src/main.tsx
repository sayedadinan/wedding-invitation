import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyTheme, pickTheme } from './lib/theme';
import './index.css';

// Colours: the theme named in the link (?theme=green / ?theme=pink), otherwise the default.
applyTheme(pickTheme());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
