import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { ThemesProvider } from '@providers/ThemesProvider.tsx';
import '../assets/styles/app.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemesProvider>
        <App />
      </ThemesProvider>
    </BrowserRouter>
  </StrictMode>,
);
