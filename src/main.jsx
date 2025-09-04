import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { UrlProvider } from './context/UrlContext.jsx';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UrlProvider>
        <App />
      </UrlProvider>
    </BrowserRouter>
  </React.StrictMode>
);