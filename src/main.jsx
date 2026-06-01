import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Ensure components in the same window react to localStorage changes
// by dispatching a custom event whenever setItem/removeItem are called.
const _origSetItem = Storage.prototype.setItem;
const _origRemoveItem = Storage.prototype.removeItem;
Storage.prototype.setItem = function(key, value) {
  _origSetItem.apply(this, [key, value]);
  try { window.dispatchEvent(new CustomEvent('camflow-localstorage', { detail: { key, newValue: value } })); } catch(e) {}
};
Storage.prototype.removeItem = function(key) {
  _origRemoveItem.apply(this, [key]);
  try { window.dispatchEvent(new CustomEvent('camflow-localstorage', { detail: { key } })); } catch(e) {}
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
