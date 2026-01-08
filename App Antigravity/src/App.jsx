
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Routes, Route } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Realizacoes from './pages/Realizacoes.jsx'
import Login from './pages/Login.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/realizacoes" element={<Realizacoes />} />
      {/* Placeholder routes for others */}
      <Route path="/exercises" element={<div style={{ padding: 20 }}>Exercícios (Em breve)</div>} />
      <Route path="/nutrition" element={<div style={{ padding: 20 }}>Nutrição (Em breve)</div>} />
      <Route path="/settings" element={<div style={{ padding: 20 }}>Configurações (Em breve)</div>} />
    </Routes>
  )
}

export default App
