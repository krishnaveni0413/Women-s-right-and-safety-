# Women's Safety & Rights Platform

A comprehensive full-stack React + Node.js/Express application providing emergency safety features, legal awareness, and community support for women.

## Features

### 🚨 Core Safety Features
- **Emergency SOS Button** - One-tap alert with live location
- **Live Location Tracking** - Real-time tracking with night mode
- **Multi-contact notification** - Alerts to trusted contacts
- **Auto police notification** - Automatic emergency services alert
- **Low bandwidth support** - Works with SMS fallback

### 📚 Legal Awareness
- **Know Your Rights** - Information on domestic violence, workplace harassment, cyber crimes, sexual assault
- **Legal Help Guide** - Step-by-step FIR & complaint filing
- **Verified Lawyer Network** - Connect with legal experts
- **Regional Languages** - Multiple language support

### 💬 Community & Support
- **Women-only Forums** - Anonymous verified community
- **Experience Sharing** - Safe space to share and ask advice
- **Unsafe Area Reporting** - Mark and report unsafe locations
- **Heatmap Visualization** - See crime patterns and safe zones

### 🏢 Workplace Safety
- **POSH Support** - Sexual harassment act information
- **Anonymous Reporting** - File workplace harassment complaints
- **Rights Information** - Know your workplace rights

### 🔐 Security & Privacy
- **End-to-End Encryption** - All data encrypted
- **Anonymous Mode** - Use app without revealing identity
- **Digital Evidence Locker** - Secure file storage
- **GDPR Compliant** - Strict data privacy

### 📊 Admin Dashboard
- **Crime Analytics** - Real-time incident mapping
- **Statistical Dashboard** - Analytics and trends
- **Police Integration** - Coordinate with authorities
- **NGO Coordination** - Work with support organizations

## Tech Stack

### Frontend
- **React 18** - UI Framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **Socket.io Client** - Real-time updates
- **React Query** - Data fetching
- **Leaflet/React-Leaflet** - Mapping

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.io** - Real-time communication
- **Bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **Twilio** - SMS/Call integration (optional)

## Project Structure

```
womens-safety-app/
├── Frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── store/             # Zustand stores
│   │   ├── services/          # API services
│   │   ├── hooks/             # Custom React hooks
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── index.html
│
├── Backend/
│   ├── src/
│   │   ├── models/            # MongoDB models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── controllers/       # Route handlers
│   │   ├── services/          # Business logic
│   │   └── index.js           # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── package.json               # Root package.json
```

## Installation & Setup

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install all subproject dependencies
npm run install:all
```

### Step 2: Configure Environment Variables

#### Backend (.env)
```bash
cd Backend
cp .env.example .env
```

Edit `.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/womens-safety
JWT_SECRET=your-super-secret-key
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Start MongoDB

```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (update MONGODB_URI in .env)
```

### Step 4: Run Development Server

```bash
# From root directory - runs both frontend and backend
npm run dev

# Or run separately:
npm run dev:client  # Frontend on http://localhost:3000
npm run dev:server  # Backend on http://localhost:5000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update user profile

### SOS Alerts
- `POST /api/sos/alert` - Create emergency alert
- `GET /api/sos/my-alerts` - Get user's alerts
- `GET /api/sos/active-alerts` - Get all active alerts
- `GET /api/sos/nearby` - Get nearby alerts
- `PUT /api/sos/:id/resolve` - Resolve alert

### Location Tracking
- `POST /api/location/update` - Update location
- `GET /api/location/history` - Get location history
- `PUT /api/location/sharing` - Toggle location sharing

### Community Forum
- `GET /api/forum/posts` - Get all posts
- `POST /api/forum/posts` - Create post
- `GET /api/forum/posts/:id` - Get single post
- `POST /api/forum/posts/:id/replies` - Add reply
- `DELETE /api/forum/posts/:id` - Delete post

### Admin Dashboard
- `GET /api/admin/statistics` - Get crime statistics
- `GET /api/admin/heatmap` - Get heatmap data
- `GET /api/admin/unsafe-areas` - Get unsafe areas
- `POST /api/admin/unsafe-areas` - Report unsafe area
- `GET /api/admin/users` - Get all users
- `GET /api/admin/recent-alerts` - Get recent alerts

## Usage Examples

### Register & Login
```typescript
// Register
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+91-9876543210',
    password: 'secure-password'
  })
})
```

### Send SOS Alert
```typescript
const response = await fetch('http://localhost:5000/api/sos/alert', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    location: { lat: 28.6139, lng: 77.2090 },
    message: 'Emergency assistance needed'
  })
})
```

### Share Location in Real-time
```typescript
navigator.geolocation.watchPosition((position) => {
  socket.emit('location-update', {
    userId: userId,
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    timestamp: new Date()
  })
})
```

## Database Models

### User
```javascript
{
  name, email, phone, password,
  emergencyContacts: [{ name, phone, relation }],
  role: 'user' | 'admin' | 'ngo',
  isLocationSharingEnabled, isNightModeEnabled,
  avatar, bio, address, isVerified
}
```

### SOS Alert
```javascript
{
  userId, location: { type: Point, coordinates },
  status: 'active' | 'resolved' | 'cancelled',
  notifiedContacts, policeNotified,
  createdAt, resolvedAt
}
```

### Forum Post
```javascript
{
  userId, title, content,
  category: 'domestic-violence' | 'workplace' | 'cyber-crime' | etc,
  isAnonymous, replies: [{ userId, content, createdAt }],
  viewCount, isVerified
}
```

### Unsafe Area
```javascript
{
  location: { type: Point, coordinates },
  address, description, reportedBy,
  incidentType: 'harassment' | 'assault' | 'theft',
  severity: 'low' | 'medium' | 'high',
  status: 'reported' | 'verified' | 'resolved'
}
```

## Security Features

1. **JWT Authentication** - Secure token-based auth
2. **Password Hashing** - bcryptjs for secure password storage
3. **CORS** - Restricted to trusted origins
4. **Rate Limiting** - Prevent abuse (can be added)
5. **Input Validation** - All inputs validated
6. **Geolocation Security** - Location shared only with trusted contacts
7. **Anonymous Mode** - Option to use platform anonymously
8. **Data Encryption** - Sensitive data encrypted at rest

## Deployment

### Heroku
```bash
# Backend
git push heroku main

# Frontend (Vercel/Netlify)
npm run build
```

### Docker
```bash
docker-compose up
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## Support & Resources

- **Domestic Violence**: National Helpline - 1800-121-0012
- **Police Emergency**: 100
- **Cyber Crime**: 1930
- **Medical Emergency**: 102

## License

MIT License - See LICENSE file for details

## Disclaimer

This application is for emergency alerting and informational purposes. Always call local emergency services (100) for immediate help. This is not a substitute for professional legal advice.

## Contact & Support

For issues, suggestions, or collaborations:
- Email: support@womensafety.app
- GitHub Issues: [Create an issue]
- Twitter: @WomenSafetyApp

---

**Stay Safe. Stay Aware. Be Empowered.** 

🛡️Screenshorts
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2fb70707-d234-44e3-ac96-57b9c1164a39" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2d348e1a-3ce1-433a-9edc-f18192669502" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1ec0200a-1ddb-4e24-8b5b-ec014d56da7c" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/0ab7e9a2-a87e-4a61-a411-b4aa5791bd4a" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/217f7e99-9bd0-4bb4-be04-e13cf66884e4" />

