import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function SOSButton() {
  const [isActive, setIsActive] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [showAddContact, setShowAddContact] = useState(false)
  const [newContact, setNewContact] = useState({ name: '', phone: '', relation: '' })
  const { user, token, addEmergencyContact, removeEmergencyContact } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user, navigate])

  const handleAddContact = () => {
    if (newContact.name && newContact.phone && newContact.relation) {
      const contact = {
        id: Date.now().toString(),
        name: newContact.name,
        phone: newContact.phone,
        relation: newContact.relation,
      }
      addEmergencyContact(contact)
      setNewContact({ name: '', phone: '', relation: '' })
      setShowAddContact(false)
      alert('Emergency contact added successfully!')
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleDeleteContact = (id: string) => {
    removeEmergencyContact(id)
  }

  const getLocation = () => {
    return new Promise<{ lat: number; lng: number }>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => reject(error)
      )
    })
  }

  const handleSOSPress = async () => {
    setIsActive(true)
    setCountdown(3)

    try {
      // Get current location
      const loc = await getLocation()
      setLocation(loc)

      // Get contacts from user store
      const contactsToNotify = user?.emergencyContacts || []

      // Send SOS alert to backend
      const response = await fetch('http://localhost:5000/api/sos/alert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          location: loc,
          timestamp: new Date(),
          contacts: contactsToNotify,
          sender: user?.name || 'User',
        }),
      })

      if (response.ok) {
        const data = await response.json()
        console.log('SOS Alert sent:', data)
        alert('🚨 Emergency SOS Alert Sent! Help is on the way.\n\nContacts notified: ' + contactsToNotify.map(c => c.name).join(', '))
      } else {
        throw new Error('Failed to send SOS alert')
      }
    } catch (error) {
      console.error('Error sending SOS alert:', error)
      alert('⚠️ Failed to send SOS alert. Please check your connection and try again.')
    }

    // Countdown timer
    for (let i = 2; i >= 0; i--) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setCountdown(i)
    }

    setIsActive(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">🚨 Emergency SOS</h1>
        <p className="text-center text-gray-600 mb-6">
          One-click emergency alert system with instant location sharing
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SOS Button Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🆘 Emergency Alert</h2>
            <p className="text-gray-600 text-sm mb-6">
              Press the button below to send emergency alert to your trusted contacts
            </p>

            <div className="flex flex-col items-center gap-6">
              {/* SOS Button */}
              <button
                onClick={handleSOSPress}
                disabled={isActive}
                className={`w-40 h-40 rounded-full flex items-center justify-center text-white font-bold text-3xl transition-all duration-300 transform ${
                  isActive
                    ? 'bg-red-600 scale-95 shadow-lg cursor-wait'
                    : 'bg-red-500 hover:bg-red-600 shadow-2xl hover:scale-110 active:scale-95 cursor-pointer'
                }`}
              >
                {isActive ? `${countdown}` : 'SOS'}
              </button>

              {/* Location Status */}
              {location && (
                <div className="w-full bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-semibold">📍 Location Captured</p>
                  <p className="text-green-700 text-sm">
                    Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                  </p>
                </div>
              )}

              {/* Features List */}
              <div className="w-full bg-gray-50 rounded-lg p-4 space-y-2">
                <h3 className="font-bold text-gray-800 mb-3">What happens:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Sends live location to emergency contacts</li>
                  <li>✓ Activates GPS tracking</li>
                  <li>✓ Sends alert message to all contacts</li>
                  <li>✓ Records incident timestamp</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Emergency Contacts Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📞 Emergency Contacts</h2>
            <p className="text-gray-600 text-sm mb-4">
              Manage your trusted emergency contacts
            </p>

            {/* Add Contact Button */}
            <button
              onClick={() => setShowAddContact(!showAddContact)}
              className="w-full mb-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition-colors"
            >
              {showAddContact ? '✕ Close' : '➕ Add Emergency Contact'}
            </button>

            {/* Add Contact Form */}
            {showAddContact && (
              <div className="bg-blue-50 rounded-lg p-4 mb-4 border-2 border-blue-200">
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Contact Name (e.g., Mom)"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number (10 digits)"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    maxLength={10}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                  />

                  <select
                    value={newContact.relation}
                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                  >
                    <option value="">Select Relation</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Sister">Sister</option>
                    <option value="Brother">Brother</option>
                    <option value="Friend">Friend</option>
                    <option value="Husband">Husband</option>
                    <option value="Other">Other</option>
                  </select>

                  <div className="flex gap-2">
                    <button
                      onClick={handleAddContact}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition-colors text-sm"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => setShowAddContact(false)}
                      className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg font-semibold transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Contacts List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {user?.emergencyContacts && user.emergencyContacts.length > 0 ? (
                user.emergencyContacts.map((contact) => (
                  <div key={contact.id} className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">{contact.name}</p>
                        <p className="text-sm text-gray-600">📞 {contact.phone}</p>
                        <p className="text-xs text-gray-500 mt-1">Relation: {contact.relation}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded text-sm font-semibold transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No emergency contacts added yet</p>
              )}
            </div>

            {/* Contacts Info */}
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800">
                <strong>💡 Tip:</strong> Add at least 3-5 trusted contacts for maximum safety coverage
              </p>
            </div>
          </div>
        </div>

        {/* Additional Safety Tips */}
        <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-6 border-2 border-purple-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">🛡️ Safety Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-gray-800 mb-2">🎯 Quick Access</p>
              <p className="text-sm text-gray-700">Keep phone unlocked at home for instant SOS access during emergencies</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-gray-800 mb-2">📍 Share Location</p>
              <p className="text-sm text-gray-700">Ensure location services are enabled for accurate emergency location tracking</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-gray-800 mb-2">✅ Keep Updated</p>
              <p className="text-sm text-gray-700">Update emergency contact numbers as your trusted circle changes</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-gray-800 mb-2">🤝 Inform Contacts</p>
              <p className="text-sm text-gray-700">Tell your emergency contacts about this app so they know what to do</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
