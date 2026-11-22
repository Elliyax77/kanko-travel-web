import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { KankoDataProvider } from './sanity/KankoDataContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <KankoDataProvider>
      <App />
    </KankoDataProvider>
  </React.StrictMode>
);
