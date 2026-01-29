import express from 'express'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// In-memory storage for real-time location updates (in production, use database)
const locationUpdates = new Map()
const activeSharing = new Map()

// Store location update
router.post('/update', authenticate, async (req, res) => {
  try {
    const { latitude, longitude, accuracy } = req.body

    const locationData = {
      userId: req.userId,
      coordinates: [longitude, latitude],
      accuracy,
      timestamp: new Date()
    }
    
    // Store location update
    locationUpdates.set(req.userId, locationData)

    res.json({
      message: 'Location updated successfully',
      location: { latitude, longitude, accuracy },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Share location with contacts in real-time
router.post('/share', authenticate, async (req, res) => {
  try {
    const { location, timestamp, contactIds, mode, sender } = req.body

    const shareData = {
      userId: req.userId,
      sender,
      location,
      timestamp,
      mode,
      contactIds,
      sharedAt: new Date(),
    }

    // Store sharing session
    if (!activeSharing.has(req.userId)) {
      activeSharing.set(req.userId, [])
    }
    activeSharing.get(req.userId).push(shareData)

    // In production, use Socket.io to broadcast to specific contacts
    // For now, store the data
    console.log(`📍 Location shared by ${sender} with ${contactIds.length} contact(s) in ${mode} mode`)

    res.json({
      message: 'Location shared successfully with emergency contacts',
      sharedWith: contactIds.length,
      mode,
      contacts: contactIds,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get user's location history
router.get('/history', authenticate, async (req, res) => {
  try {
    const history = locationUpdates.get(req.userId) || []
    res.json({ history: Array.isArray(history) ? history : [history] })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get sharing sessions
router.get('/sharing-history', authenticate, async (req, res) => {
  try {
    const sharingHistory = activeSharing.get(req.userId) || []
    res.json({ 
      sharingHistory,
      activeCount: sharingHistory.length 
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Enable/disable location sharing
router.put('/sharing', authenticate, async (req, res) => {
  try {
    const { isEnabled } = req.body
    
    if (!isEnabled) {
      // Clear sharing sessions
      activeSharing.delete(req.userId)
    }

    res.json({
      message: 'Location sharing preference updated',
      isEnabled,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
