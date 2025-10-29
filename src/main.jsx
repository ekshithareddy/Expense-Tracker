import { StrictMode } from 'react';//StrictMode is a tool from React that helps you find potential problems in your app during development.
import { createRoot } from 'react-dom/client';//StrictMode is a tool from React that helps you problems in your app during development.
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
