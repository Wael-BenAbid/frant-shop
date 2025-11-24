import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Global error handler for React DOM issues (development only)
if (process.env.NODE_ENV === 'development') {
  window.addEventListener("error", (event) => {
    if (
      event.message.includes("removeChild") &&
      event.message.includes("not a child of this node")
    ) {
      event.preventDefault();
      console.warn("Ignored React DOM manipulation error (likely Keycloak-related)");
    }
  });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
