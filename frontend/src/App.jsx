import React, { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

const AppContent = () => {
  const { user } = useAuth()
  const [showLogin, setShowLogin] = useState(true)

  if (user) return <Dashboard />

  return (
    <div className="auth-container">
      <div className="auth-bg">
        <div className="auth-bg-text">
          <h1>TravelBook</h1>
          <p>Your journey begins here 🌏</p>
        </div>
      </div>
      <div className="auth-form-container">
        {showLogin
          ? <Login onSwitch={() => setShowLogin(false)} />
          : <Register onSwitch={() => setShowLogin(true)} />
        }
      </div>
    </div>
  )
}

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
)

export default App
