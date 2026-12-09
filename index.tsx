import React from 'react';
import ReactDOM from 'react-dom/client';
import './src/fonts.css';
import './src/index.css';
import { initWebSpriteAtlas } from './src/game/webSpriteInit';
import App from './App';

initWebSpriteAtlas();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
