import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// Demo users storage (when MongoDB is unavailable)
const demoUsers = new Map()

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    // Check MongoDB connection
    const mongoConnected = User.collection.conn.readyState === 1
    
    if (mongoConnected) {
      // Use MongoDB
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ message: 'Email already registered' })
      }

      const user = new User({
        name,
        email,
        phone,
        password,
        isVerified: true,
      })

      await user.save()

      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      )

      res.status(201).json({
        message: 'User registered successfully',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
        token,
      })
    } else {
      // Demo mode - use in-memory storage
      if (demoUsers.has(email)) {
        return res.status(400).json({ message: 'Email already registered (Demo Mode)' })
      }

      const demoUser = {
        _id: 'demo_' + Date.now(),
        name,
        email,
        phone,
        role: 'user',
        emergencyContacts: [],
        isVerified: true,
      }

      demoUsers.set(email, { ...demoUser, password })

      const token = jwt.sign(
        { userId: demoUser._id, email: demoUser.email },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      )

      res.status(201).json({
        message: 'User registered successfully (Demo Mode - Data not persisted)',
        user: demoUser,
        token,
      })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const mongoConnected = User.collection.conn.readyState === 1

    if (mongoConnected) {
      // Use MongoDB
      const user = await User.findOne({ email }).select('+password')
      if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ message: 'Invalid email or password' })
      }

      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      )

      res.json({
        message: 'Login successful',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          emergencyContacts: user.emergencyContacts,
        },
        token,
      })
    } else {
      // Demo mode
      const demoUser = demoUsers.get(email)
      if (!demoUser || demoUser.password !== password) {
        return res.status(401).json({ message: 'Invalid email or password (Demo Mode)' })
      }

      const token = jwt.sign(
        { userId: demoUser._id, email: demoUser.email },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      )

      res.json({
        message: 'Login successful (Demo Mode)',
        user: {
          id: demoUser._id,
          name: demoUser.name,
          email: demoUser.email,
          phone: demoUser.phone,
          role: demoUser.role,
          emergencyContacts: demoUser.emergencyContacts,
        },
        token,
      })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update user
router.put('/me', authenticate, async (req, res) => {
  try {
    const { name, phone, emergencyContacts } = req.body
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        phone,
        emergencyContacts,
      },
      { new: true }
    )
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
