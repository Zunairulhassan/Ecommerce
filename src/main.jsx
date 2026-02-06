import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProductModalProvider } from './Components/ProductModalContext/ProductModalContext.jsx'; // 👈 make sure path is correct

createRoot(document.getElementById('root')).render(
  <ProductModalProvider>
    <App />
  </ProductModalProvider>,
)
