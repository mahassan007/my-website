import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import './styles/index.css';

const container = document.getElementById('root') || document.getElementById('content-generator-ai');
if (!container) {
  throw new Error('Root container not found. Add <div id="content-generator-ai"></div> to your page or install the app in a root element.');
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <AppProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(5, 10, 15, 0.92)',
                color: '#e5fff5',
                border: '1px solid rgba(52, 211, 153, 0.2)',
              },
            }}
          />
        </AppProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>,
);
