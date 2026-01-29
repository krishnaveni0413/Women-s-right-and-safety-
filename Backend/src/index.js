import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import { Server as SocketIOServer } from 'socket.io'
import mongoose from 'mongoose'

import authRoutes from './routes/auth.routes.js'
import sosRoutes from './routes/sos.routes.js'
import locationRoutes from './routes/location.routes.js'
import forumRoutes from './routes/forum.routes.js'
import adminRoutes from './routes/admin.routes.js'

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
})

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Database Connection
let mongoConnected = false
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/womens-safety', {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 5000,
  })
  .then(() => {
    mongoConnected = true
    console.log('✓ MongoDB connected successfully')
  })
  .catch((err) => {
    mongoConnected = false
    console.log('⚠ MongoDB connection failed. Running in demo mode.')
    console.log('To enable database: Install MongoDB or configure MongoDB Atlas')
  })

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/sos', sosRoutes)
app.use('/api/location', locationRoutes)
app.use('/api/forum', forumRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' })
})

// Socket.IO Events for real-time features
io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('location-update', (data) => {
    socket.broadcast.emit('location-update', data)
  })

  socket.on('sos-alert', (data) => {
    io.emit('sos-alert', data)
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export { io }
