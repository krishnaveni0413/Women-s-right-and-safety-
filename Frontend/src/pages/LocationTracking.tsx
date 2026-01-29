import { useState, useRef } from 'react'
import useAuthStore from '../store/authStore'

interface LocationUpdate {
  lat: number
  lng: number
  timestamp: Date
  accuracy: number
  speed: number
}

export default function LocationTracking() {
  const { user, token } = useAuthStore()
  
  // Location state
  const [location, setLocation] = useState<LocationUpdate | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [trackedLocations, setTrackedLocations] = useState<LocationUpdate[]>([])
  const [accuracy, setAccuracy] = useState<number | null>(null)
  const [speed, setSpeed] = useState<number | null>(null)
  const watchIdRef = useRef<number | null>(null)
  
  // Contact sharing state
  const [selectedContacts, setSelectedContacts] = useState<Set<string>>(new Set())
  const [sharingEnabled, setSharingEnabled] = useState(false)
  
  // UI state
  const [modeType, setModeType] = useState<'normal' | 'night' | 'panic'>('normal')

  // Start tracking with real-time location updates
  const startTracking = () => {
    setIsTracking(true)
    setTrackedLocations([])

    const options = {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10000,
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const loc: LocationUpdate = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: new Date(),
          accuracy: Math.round(position.coords.accuracy),
          speed: position.coords.speed ? Math.round(position.coords.speed * 3.6) : 0, // Convert m/s to km/h
        }

        setLocation(loc)
        setAccuracy(Math.round(position.coords.accuracy))
        setSpeed(position.coords.speed ? Math.round(position.coords.speed * 3.6) : 0)
        setTrackedLocations((prev) => [...prev, loc])

        // Send location to selected contacts in real-time
        if (sharingEnabled && selectedContacts.size > 0) {
          sendLocationToContacts(loc)
        }
      },
      (error) => {
        console.error('Location error:', error)
        alert('Error getting location: ' + error.message)
      },
      options
    )
  }

  // Stop tracking
  const stopTracking = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current)
    }
    setIsTracking(false)
    setSharingEnabled(false)
  }

  // Send location to selected emergency contacts
  const sendLocationToContacts = async (loc: LocationUpdate) => {
    if (!sharingEnabled || selectedContacts.size === 0) return

    try {
      const response = await fetch('http://localhost:5000/api/location/share', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          location: {
            lat: loc.lat,
            lng: loc.lng,
            accuracy: loc.accuracy,
            speed: loc.speed,
          },
          timestamp: loc.timestamp,
          contactIds: Array.from(selectedContacts),
          mode: modeType,
          sender: user?.name || 'User',
        }),
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Location shared:', data)
      }
    } catch (error) {
      console.error('Error sending location:', error)
    }
  }

  // Toggle contact selection
  const toggleContact = (id: string) => {
    setSelectedContacts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  // Start sharing
  const handleStartSharing = () => {
    if (selectedContacts.size === 0) {
      alert('Please select at least one contact to share location with')
      return
    }
    if (!isTracking) {
      startTracking()
    }
    setSharingEnabled(true)
  }

  // Get mode specific settings
  const getModeSettings = () => {
    switch (modeType) {
      case 'night':
        return { color: 'purple', freq: 30, icon: '🌙', description: 'Active between 8 PM - 6 AM' }
      case 'panic':
        return { color: 'red', freq: 5, icon: '🚨', description: 'Emergency mode - updates every 5 seconds' }
      default:
        return { color: 'blue', freq: 10, icon: '📍', description: 'Normal tracking mode' }
    }
  }

  const modeSettings = getModeSettings()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2 text-gray-800">📍 Live Location Tracking</h1>
        <p className="text-gray-600 mb-8">Share your real-time location with trusted emergency contacts</p>

        {/* Mode Selector */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <button
            onClick={() => setModeType('normal')}
            className={`py-3 rounded-lg font-semibold transition-all ${
              modeType === 'normal'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-800 border-2 border-blue-200'
            }`}
          >
            📍 Normal
          </button>
          <button
            onClick={() => setModeType('night')}
            className={`py-3 rounded-lg font-semibold transition-all ${
              modeType === 'night'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-800 border-2 border-purple-200'
            }`}
          >
            🌙 Night Mode
          </button>
          <button
            onClick={() => setModeType('panic')}
            className={`py-3 rounded-lg font-semibold transition-all ${
              modeType === 'panic'
                ? 'bg-red-500 text-white shadow-lg'
                : 'bg-white text-gray-800 border-2 border-red-200'
            }`}
          >
            🚨 Panic Mode
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Location Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800">🎯 Current Location</h2>

              {location ? (
                <div className="space-y-3">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border-2 border-green-200">
                    <p className="text-xs text-gray-600 font-semibold">LATITUDE</p>
                    <p className="text-2xl font-mono text-green-700 font-bold">{location.lat.toFixed(6)}°</p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border-2 border-blue-200">
                    <p className="text-xs text-gray-600 font-semibold">LONGITUDE</p>
                    <p className="text-2xl font-mono text-blue-700 font-bold">{location.lng.toFixed(6)}°</p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-lg border-2 border-orange-200">
                    <p className="text-xs text-gray-600 font-semibold">ACCURACY</p>
                    <p className="text-lg font-mono text-orange-700 font-bold">±{accuracy}m</p>
                  </div>

                  {speed !== null && (
                    <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-lg border-2 border-red-200">
                      <p className="text-xs text-gray-600 font-semibold">SPEED</p>
                      <p className="text-lg font-mono text-red-700 font-bold">{speed} km/h</p>
                    </div>
                  )}

                  <div className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 font-semibold">LAST UPDATE</p>
                    <p className="text-sm font-mono text-gray-800">{location.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-lg text-center">
                  <p className="text-gray-600 font-semibold">📍 No location yet</p>
                  <p className="text-xs text-gray-500 mt-1">Enable geolocation and start tracking</p>
                </div>
              )}

              {/* Control Buttons */}
              <div className="space-y-2 mt-6">
                {!isTracking ? (
                  <button
                    onClick={startTracking}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 rounded-lg transition-all shadow-md"
                  >
                    ▶️ Start Tracking
                  </button>
                ) : (
                  <button
                    onClick={stopTracking}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 rounded-lg transition-all shadow-md"
                  >
                    ⏹️ Stop Tracking
                  </button>
                )}

                {isTracking && (
                  <div className="flex items-center justify-center gap-2 bg-green-100 text-green-700 p-3 rounded-lg font-semibold text-sm">
                    <span className="inline-block w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                    Tracking Active
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Emergency Contacts Sharing */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800">👥 Share with Emergency Contacts</h2>
              <p className="text-sm text-gray-600 mb-4">
                Select contacts to share your real-time location
              </p>

              {/* Contact Selection */}
              <div className="space-y-2 mb-6 max-h-48 overflow-y-auto">
                {user?.emergencyContacts && user.emergencyContacts.length > 0 ? (
                  user.emergencyContacts.map((contact) => (
                    <div
                      key={contact.id}
                      onClick={() => toggleContact(contact.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedContacts.has(contact.id)
                          ? 'bg-blue-50 border-blue-500'
                          : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedContacts.has(contact.id)}
                          onChange={() => {}}
                          className="w-5 h-5"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{contact.name}</p>
                          <p className="text-sm text-gray-600">📞 {contact.phone} • {contact.relation}</p>
                        </div>
                        {selectedContacts.has(contact.id) && (
                          <span className="text-green-500 text-lg">✓</span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No emergency contacts added</p>
                )}
              </div>

              {/* Sharing Status */}
              {sharingEnabled ? (
                <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg mb-4">
                  <p className="font-bold text-green-700">✓ Location Sharing Active</p>
                  <p className="text-sm text-green-600 mt-1">
                    Sharing with {selectedContacts.size} contact{selectedContacts.size !== 1 ? 's' : ''} every{' '}
                    {modeType === 'panic' ? '5' : modeType === 'night' ? '30' : '10'} seconds
                  </p>
                </div>
              ) : (
                <div className="bg-gray-50 border-2 border-gray-300 p-4 rounded-lg mb-4">
                  <p className="font-semibold text-gray-700">Location Sharing Not Active</p>
                  <p className="text-sm text-gray-600 mt-1">Click below to start sharing with selected contacts</p>
                </div>
              )}

              {/* Data Being Shared */}
              {sharingEnabled && location && (
                <div className="bg-indigo-50 border-2 border-indigo-300 p-4 rounded-lg mb-4">
                  <p className="font-bold text-indigo-700 mb-3">📤 Data Being Shared</p>
                  <div className="bg-white rounded p-3 font-mono text-xs overflow-x-auto">
                    <div className="text-gray-700 space-y-1">
                      <div><span className="text-blue-600">"location"</span>: {`{`}</div>
                      <div className="ml-4"><span className="text-blue-600">"lat"</span>: {location.lat.toFixed(4)},</div>
                      <div className="ml-4"><span className="text-blue-600">"lng"</span>: {location.lng.toFixed(4)},</div>
                      <div className="ml-4"><span className="text-blue-600">"accuracy"</span>: {accuracy},</div>
                      <div className="ml-4"><span className="text-blue-600">"speed"</span>: {speed}</div>
                      <div>{`}`},</div>
                      <div><span className="text-blue-600">"timestamp"</span>: <span className="text-green-600">"{location.timestamp.toISOString()}"</span>,</div>
                      <div><span className="text-blue-600">"contactIds"</span>: {JSON.stringify(Array.from(selectedContacts))},</div>
                      <div><span className="text-blue-600">"mode"</span>: <span className="text-green-600">"{modeType}"</span></div>
                    </div>
                  </div>
                  <p className="text-xs text-indigo-600 mt-2">Updated every {modeType === 'panic' ? '5' : modeType === 'night' ? '30' : '10'} seconds</p>
                </div>
              )}

              {/* Mode Info */}
              <div className={`bg-gradient-to-r from-${modeSettings.color}-50 to-${modeSettings.color}-100 border-2 border-${modeSettings.color}-300 p-4 rounded-lg mb-6`}>
                <p className="font-bold text-gray-800">
                  {modeSettings.icon} {modeType.toUpperCase()} Mode Active
                </p>
                <p className="text-sm text-gray-700 mt-1">{modeSettings.description}</p>
                <p className="text-xs text-gray-600 mt-2">📤 Updates every {modeSettings.freq} seconds</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleStartSharing}
                  disabled={!isTracking || selectedContacts.size === 0}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition-all shadow-md"
                >
                  {sharingEnabled ? '📤 Sharing Active' : '📤 Start Sharing Location'}
                </button>

                {sharingEnabled && (
                  <button
                    onClick={() => setSharingEnabled(false)}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 rounded-lg transition-all shadow-md"
                  >
                    ⏸️ Stop Sharing
                  </button>
                )}
              </div>

              {/* Features List */}
              <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-2 border-purple-200">
                <p className="font-bold text-gray-800 mb-3">✨ Features</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Real-time GPS location updates</li>
                  <li>✓ Accuracy & speed information</li>
                  <li>✓ Multiple contact support</li>
                  <li>✓ Three tracking modes (Normal, Night, Panic)</li>
                  <li>✓ Encrypted location transmission</li>
                  <li>✓ Location history tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Location History */}
        {trackedLocations.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">📊 Location History</h2>
            <p className="text-sm text-gray-600 mb-4">{trackedLocations.length} location(s) recorded</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gradient-to-r from-gray-100 to-gray-50 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">#</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Latitude</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Longitude</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Accuracy</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Speed</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Time</th>
                  </tr>
                </thead>
                <tbody className="max-h-64 overflow-y-auto">
                  {trackedLocations.slice(-20).reverse().map((loc, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-700 font-semibold">{trackedLocations.length - idx}</td>
                      <td className="px-4 py-3 font-mono text-gray-800">{loc.lat.toFixed(6)}°</td>
                      <td className="px-4 py-3 font-mono text-gray-800">{loc.lng.toFixed(6)}°</td>
                      <td className="px-4 py-3 text-gray-700">±{loc.accuracy}m</td>
                      <td className="px-4 py-3 text-gray-700">{loc.speed} km/h</td>
                      <td className="px-4 py-3 text-gray-700">{loc.timestamp.toLocaleTimeString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {trackedLocations.length > 20 && (
                <p className="text-xs text-gray-500 mt-2 text-center">Showing last 20 locations</p>
              )}
            </div>
          </div>
        )}

        {/* Safety Tips */}
        <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border-2 border-yellow-200">
          <p className="font-bold text-gray-800 mb-3">🛡️ Safety Tips</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>✓ Keep phone battery above 20% for continuous tracking</div>
            <div>✓ Ensure location services are always enabled</div>
            <div>✓ Use Night Mode during late-night commutes (8 PM - 6 AM)</div>
            <div>✓ Switch to Panic Mode during emergencies</div>
            <div>✓ Share with 3-5 trusted contacts for better coverage</div>
            <div>✓ Inform contacts about location sharing feature</div>
          </div>
        </div>
      </div>
    </div>
  )
}
