import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Membuat root ReactDOM dan merender aplikasi ke dalam elemen 'root' di HTML
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Merender komponen utama App */}
    <App />
  </React.StrictMode>,
)
