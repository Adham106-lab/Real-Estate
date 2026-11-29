import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { RegisterProvider } from './components/shared/RegisterModal';
import './styles/theme.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <RegisterProvider>
          <App />
        </RegisterProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
