import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from 'react-router-dom';
import {router} from './router.jsx';
import { AuthContextProvider } from '../context/AuthContext.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    </AuthContextProvider>
  </StrictMode>,
)
