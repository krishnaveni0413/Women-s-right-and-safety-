import express from 'express'
import SOSAlert from '../models/SOSAlert.js'
import UnsafeArea from '../models/UnsafeArea.js'
import User from '../models/User.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// Get crime statistics dashboard
router.get('/statistics', authenticate, async (req, res) => {
  try {
    const totalAlerts = await SOSAlert.countDocuments()
    const activeAlerts = await SOSAlert.countDocuments({ status: 'active' })
    const resolvedAlerts = await SOSAlert.countDocuments({ status: 'resolved' })
    const unsafeAreas = await UnsafeArea.countDocuments()

    const alertsByType = await SOSAlert.aggregate([
      { $group: { _id: '$alertType', count: { $sum: 1 } } },
    ])

    const alertsByIncident = await UnsafeArea.aggregate([
      { $group: { _id: '$incidentType', count: { $sum: 1 } } },
    ])

    res.json({
      totalAlerts,
      activeAlerts,
      resolvedAlerts,
      unsafeAreas,
      alertsByType,
      alertsByIncident,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get heatmap data
router.get('/heatmap', async (req, res) => {
  try {
    const unsafeAreas = await UnsafeArea.find({
      status: 'verified',
    }).select('location incidentType severity')

    const heatmapData = unsafeAreas.map((area) => ({
      lat: area.location.coordinates[1],
      lng: area.location.coordinates[0],
      intensity: area.severity === 'high' ? 1 : area.severity === 'medium' ? 0.6 : 0.3,
      type: area.incidentType,
    }))

    res.json(heatmapData)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all unsafe areas
router.get('/unsafe-areas', async (req, res) => {
  try {
    const areas = await UnsafeArea.find()
      .sort({ createdAt: -1 })
      .populate('reportedBy', 'name')

    res.json(areas)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Report unsafe area
router.post('/unsafe-areas', authenticate, async (req, res) => {
  try {
    const { latitude, longitude, address, description, incidentType, severity } = req.body

    const area = new UnsafeArea({
      location: {
        type: 'Point',
        coordinates: [longitude, latitude],
      },
      address,
      description,
      incidentType,
      severity,
      reportedBy: req.userId,
    })

    await area.save()

    res.status(201).json({
      message: 'Unsafe area reported successfully',
      area,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify unsafe area
router.put('/unsafe-areas/:id/verify', authenticate, async (req, res) => {
  try {
    const area = await UnsafeArea.findByIdAndUpdate(
      req.params.id,
      {
        isVerified: true,
        status: 'verified',
      },
      { new: true }
    )
    res.json(area)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get user management
router.get('/users', authenticate, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get recent alerts
router.get('/recent-alerts', async (req, res) => {
  try {
    const alerts = await SOSAlert.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('userId', 'name phone')

    res.json(alerts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
