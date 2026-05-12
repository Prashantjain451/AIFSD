import React, { useState, useEffect } from 'react'
import API from '../api'
import { useAuth } from '../context/AuthContext'

const INITIAL_FORM = {
  destinationName: '',
  travelDate: '',
  numberOfTravelers: 1,
  packageType: 'Silver',
  price: '',
  bookingStatus: 'Pending',
  contactAddress: '',
}

const statusColors = {
  Pending: '#f59e0b',
  Confirmed: '#10b981',
  Cancelled: '#ef4444',
}

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [bookings, setBookings] = useState([])
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings')
      setBookings(data)
    } catch {
      setError('Failed to fetch bookings')
    }
  }

  useEffect(() => { fetchBookings() }, [])

  const showMessage = (msg, isError = false) => {
    if (isError) setError(msg)
    else setSuccess(msg)
    setTimeout(() => { setError(''); setSuccess('') }, 3000)
  }

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingId) {
        await API.put(`/bookings/${editingId}`, formData)
        showMessage('Booking updated successfully! ✅')
      } else {
        await API.post('/bookings', formData)
        showMessage('Booking added successfully! 🎉')
      }
      setFormData(INITIAL_FORM)
      setEditingId(null)
      setShowForm(false)
      fetchBookings()
    } catch (err) {
      showMessage(err.response?.data?.message || 'Operation failed', true)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (booking) => {
    setFormData({
      destinationName: booking.destinationName,
      travelDate: booking.travelDate.split('T')[0],
      numberOfTravelers: booking.numberOfTravelers,
      packageType: booking.packageType,
      price: booking.price,
      bookingStatus: booking.bookingStatus,
      contactAddress: booking.contactAddress,
    })
    setEditingId(booking._id)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return
    try {
      await API.delete(`/bookings/${id}`)
      showMessage('Booking deleted successfully!')
      fetchBookings()
    } catch {
      showMessage('Failed to delete booking', true)
    }
  }

  const handleCancel = () => {
    setFormData(INITIAL_FORM)
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">✈️ TravelBook</div>
        <div className="navbar-right">
          <span className="user-greeting">Hello, {user?.name} 👋</span>
          <button onClick={logout} className="btn btn-logout">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {!showForm && (
          <button className="btn btn-primary add-btn" onClick={() => setShowForm(true)}>
            + Add New Booking
          </button>
        )}

        {showForm && (
          <div className="form-card">
            <h3>{editingId ? '✏️ Update Booking' : '📋 New Booking'}</h3>
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Destination Name</label>
                  <input type="text" name="destinationName" placeholder="e.g. Goa, Manali" value={formData.destinationName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Travel Date</label>
                  <input type="date" name="travelDate" value={formData.travelDate} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Number of Travelers</label>
                  <input type="number" name="numberOfTravelers" min="1" value={formData.numberOfTravelers} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Package Type</label>
                  <select name="packageType" value={formData.packageType} onChange={handleChange}>
                    <option value="Silver">🥈 Silver</option>
                    <option value="Gold">🥇 Gold</option>
                    <option value="Platinum">💎 Platinum</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" name="price" min="0" placeholder="e.g. 15000" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Booking Status</label>
                  <select name="bookingStatus" value={formData.bookingStatus} onChange={handleChange}>
                    <option value="Pending">⏳ Pending</option>
                    <option value="Confirmed">✅ Confirmed</option>
                    <option value="Cancelled">❌ Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="form-group full-width">
                <label>Contact Address</label>
                <textarea name="contactAddress" placeholder="Enter your full contact address" value={formData.contactAddress} onChange={handleChange} required rows={3} />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Saving...' : editingId ? 'Update Booking' : 'Add Booking'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="bookings-section">
          <h3>📦 Your Bookings ({bookings.length})</h3>
          {bookings.length === 0 ? (
            <div className="empty-state">
              <span>🗺️</span>
              <p>No bookings yet. Add your first travel package!</p>
            </div>
          ) : (
            <div className="bookings-grid">
              {bookings.map((booking) => (
                <div key={booking._id} className="booking-card">
                  <div className="booking-header">
                    <h4>📍 {booking.destinationName}</h4>
                    <span className="status-badge" style={{ backgroundColor: statusColors[booking.bookingStatus] }}>
                      {booking.bookingStatus}
                    </span>
                  </div>
                  <div className="booking-details">
                    <p>📅 <strong>Travel Date:</strong> {new Date(booking.travelDate).toLocaleDateString('en-IN')}</p>
                    <p>👥 <strong>Travelers:</strong> {booking.numberOfTravelers}</p>
                    <p>📦 <strong>Package:</strong> {booking.packageType}</p>
                    <p>💰 <strong>Price:</strong> ₹{booking.price.toLocaleString()}</p>
                    <p>🏠 <strong>Address:</strong> {booking.contactAddress}</p>
                  </div>
                  <div className="booking-actions">
                    <button className="btn btn-edit" onClick={() => handleEdit(booking)}>✏️ Edit</button>
                    <button className="btn btn-delete" onClick={() => handleDelete(booking._id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
