import express from 'express'
import SOSAlert from '../models/SOSAlert.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// Create SOS Alert
router.post('/alert', authenticate, async (req, res) => {
  try {
    const { location, message, alertType } = req.body

    const alert = new SOSAlert({
      userId: req.userId,
      location: {
        type: 'Point',
        coordinates: [location.lng, location.lat],
      },
      message,
      alertType: alertType || 'manual',
      status: 'active',
    })

    await alert.save()

    // In real implementation, notify emergency contacts and police
    // sendNotificationToContacts(alert)
    // notifyPolice(alert)

    res.status(201).json({
      message: 'SOS alert created successfully',
      alert,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get user's SOS alerts
router.get('/my-alerts', authenticate, async (req, res) => {
  try {
    const alerts = await SOSAlert.find({ userId: req.userId }).sort({
      createdAt: -1,
    })
    res.json(alerts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all active SOS alerts (for admin/emergency services)
router.get('/active-alerts', async (req, res) => {
  try {
    const alerts = await SOSAlert.find({ status: 'active' })
      .populate('userId', 'name phone email')
      .sort({ createdAt: -1 })
    res.json(alerts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Resolve SOS alert
router.put('/:id/resolve', authenticate, async (req, res) => {
  try {
    const alert = await SOSAlert.findByIdAndUpdate(
      req.params.id,
      {
        status: 'resolved',
        resolvedAt: new Date(),
      },
      { new: true }
    )
    res.json(alert)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get nearby SOS alerts
router.get('/nearby', authenticate, async (req, res) => {
  try {
    const { latitude, longitude, distance } = req.query
    const alerts = await SOSAlert.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: distance || 5000, // 5km radius by default
        },
      },
    })
    res.json(alerts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
