import React, { useState } from 'react'
import API from '../api'
import { useAuth } from '../context/AuthContext'

const Register = ({ onSwitch }) => {
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    mobileNumber: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await API.post('/register', formData)
      login(data.user, data.token)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="auth-icon">✈️</span>
        <h2>Create Account</h2>
        <p>Join TravelBook and explore the world</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" placeholder="Min 6 characters" value={formData.password} onChange={handleChange} required minLength={6} />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <input type="tel" name="mobileNumber" placeholder="10-digit mobile number" value={formData.mobileNumber} onChange={handleChange} required pattern="[0-9]{10}" />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account?{' '}
        <button onClick={onSwitch} className="link-btn">Login here</button>
      </p>
    </div>
  )
}

export default Register
