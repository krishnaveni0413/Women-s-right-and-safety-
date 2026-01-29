# Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER (React App)                        │
│                     http://localhost:3000                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Home Page   │  │  SOS Feature │  │  Location    │  │  Forum       │ │
│  │              │  │  Tracking    │  │  Tracking    │  │  Community   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Know Your   │  │  Legal Help  │  │  Unsafe Area │  │  Admin       │ │
│  │  Rights      │  │  Complaint   │  │  Reporting   │  │  Dashboard   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                                           │
│  State Management (Zustand)                                             │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Auth Store: user, token, login(), logout(), updateUser()       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                           │
└───────────────────────┬───────────────────────────────────────────────────┘
                        │ HTTP Requests (Axios)
                        │ WebSocket (Socket.io)
                        │
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
┌──────────────────────────┐    ┌──────────────────────┐
│   API Gateway/CORS       │    │  WebSocket Server    │
│   (Express Middleware)   │    │  (Socket.io)         │
└──────────────┬───────────┘    └──────────┬───────────┘
               │                           │
        ┌──────┴───────────────────────────┴──────┐
        │                                          │
        ▼                                          ▼
┌────────────────────────────────────────────────────────────────┐
│                   EXPRESS.JS API SERVER                         │
│                   http://localhost:5000                         │
├────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Authentication Routes          SOS Alert Routes                │
│  ├─ POST /api/auth/register    ├─ POST /api/sos/alert          │
│  ├─ POST /api/auth/login       ├─ GET /api/sos/my-alerts       │
│  ├─ GET /api/auth/me           ├─ GET /api/sos/active-alerts   │
│  └─ PUT /api/auth/me           ├─ GET /api/sos/nearby          │
│                                └─ PUT /api/sos/:id/resolve     │
│  Location Routes               Forum Routes                      │
│  ├─ POST /api/location/update  ├─ GET /api/forum/posts         │
│  ├─ GET /api/location/history  ├─ POST /api/forum/posts        │
│  └─ PUT /api/location/sharing  ├─ GET /api/forum/posts/:id     │
│                                ├─ POST /api/forum/posts/:id/replies
│  Admin Routes                  └─ DELETE /api/forum/posts/:id  │
│  ├─ GET /api/admin/statistics                                   │
│  ├─ GET /api/admin/heatmap     Unsafe Areas Routes              │
│  ├─ GET /api/admin/unsafe-areas├─ POST /api/admin/unsafe-areas│
│  ├─ POST /api/admin/unsafe-areas├─ GET /api/admin/unsafe-areas│
│  ├─ PUT /api/admin/unsafe-areas/:id/verify                     │
│  └─ GET /api/admin/recent-alerts                               │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   Authentication Middleware                 │ │
│  │  ┌─────────────────────────────────────────────────────┐   │ │
│  │  │ JWT Token Verification (req.headers.authorization)  │   │ │
│  │  │ Sets req.userId for protected routes               │   │ │
│  │  └─────────────────────────────────────────────────────┘   │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   Business Logic Layer                      │ │
│  │  ├─ User authentication & profile management               │ │
│  │  ├─ SOS alert creation & notification                      │ │
│  │  ├─ Location tracking & history                            │ │
│  │  ├─ Forum post management & replies                        │ │
│  │  ├─ Unsafe area reporting & verification                   │ │
│  │  └─ Admin analytics & dashboard data                       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────┬──────────────────────────────────────┘
                          │ Mongoose ODM
                          │ Query Building
                          │
        ┌─────────────────┴──────────────────┐
        │                                    │
        ▼                                    ▼
┌──────────────────────┐            ┌──────────────────────┐
│   MongoDB Server     │            │  Database Indexes    │
│   mongodb://localhost│            │  (Geospatial)        │
│   :27017             │            │  (User Emails)       │
└──────────────────────┘            └──────────────────────┘
        │
        ├─ User Collection
        │  {id, name, email, phone, password, emergencyContacts,
        │   role, isLocationSharingEnabled, isVerified, createdAt}
        │
        ├─ SOSAlert Collection
        │  {id, userId, location: {type: Point, coordinates},
        │   status, notifiedContacts, policeNotified, createdAt}
        │
        ├─ ForumPost Collection
        │  {id, userId, title, content, category, isAnonymous,
        │   replies: [{userId, content, createdAt}], viewCount}
        │
        └─ UnsafeArea Collection
           {id, location: {type: Point}, address, incidentType,
            severity, reportedBy, status, createdAt}
```

## Data Flow Diagrams

### 1. SOS Alert Flow

```
User Clicks SOS Button
        │
        ▼
Browser requests geolocation
        │
        ▼
User grants permission
        │
        ▼
Get GPS coordinates (lat, lng)
        │
        ▼
Send POST /api/sos/alert {location, userId}
        │
        ▼
Express API validates JWT token
        │
        ▼
MongoDB creates SOSAlert document
        │
        ▼
Socket.io emits 'sos-alert' event
        │
        ├─→ Notify emergency contacts
        ├─→ Alert police (if integrated)
        └─→ Update admin dashboard in real-time
        │
        ▼
Return alert details to frontend
        │
        ▼
Display confirmation to user
```

### 2. Authentication Flow

```
User fills registration form
        │
        ▼
POST /api/auth/register {name, email, phone, password}
        │
        ▼
Server validates inputs
        │
        ▼
Check if email already exists
        │
        ├─→ YES: Return error
        │
        └─→ NO: Continue
                │
                ▼
            Hash password with bcryptjs
                │
                ▼
            Create User document in MongoDB
                │
                ▼
            Generate JWT token
                │
                ▼
            Return {user, token} to frontend
                │
                ▼
            Zustand store saves token & user
                │
                ▼
            localStorage persists data
                │
                ▼
            Redirect to /sos page
```

### 3. Forum Post Creation Flow

```
User writes forum post
        │
        ▼
Click "Create Post" button
        │
        ▼
POST /api/forum/posts {title, content, category, isAnonymous}
        │
        ▼
Middleware verifies JWT token
        │
        ▼
Extract userId from token
        │
        ▼
MongoDB creates ForumPost document
        │
        ▼
Return created post to frontend
        │
        ▼
Add post to state/cache
        │
        ▼
Display success message
        │
        ▼
Redirect to post page or forum feed
```

### 4. Real-time Location Sharing

```
User enables location sharing
        │
        ▼
navigator.geolocation.watchPosition()
        │
        ├─→ Every 10 seconds (or per config)
        │   │
        │   ▼
        │   Get current GPS coordinates
        │   │
        │   ▼
        │   Socket.io emit 'location-update'
        │   │{userId, lat, lng, timestamp}
        │   │
        │   ▼
        │   Server receives and broadcasts
        │   │
        │   ▼
        │   Trusted contacts see real-time
        │   │location on their map
        │   │
        └─→ Continue watching...
        │
        ▼
User clicks "Stop Tracking"
        │
        ▼
clearWatch stops geolocation updates
```

## Component Hierarchy

```
App.tsx
├─ Navbar.tsx
│  ├─ useAuthStore (user, logout)
│  ├─ useNavigate (routing)
│  └─ Links to all pages
│
├─ Routes
│  │
│  ├─ Public Routes
│  │  ├─ Home.tsx
│  │  ├─ Login.tsx (Auth/Login)
│  │  └─ Register.tsx (Auth/Register)
│  │
│  └─ PrivateRoute.tsx (Protected)
│     ├─ SOSButton.tsx
│     │  ├─ useState (location, countdown)
│     │  ├─ getLocation()
│     │  └─ handleSOSPress()
│     │
│     ├─ LocationTracking.tsx
│     │  ├─ useState (location, tracking)
│     │  ├─ startTracking()
│     │  ├─ stopTracking()
│     │  └─ Location history table
│     │
│     ├─ KnowYourRights.tsx
│     │  ├─ Rights by category
│     │  ├─ Helpline numbers
│     │  └─ Static content
│     │
│     ├─ CommunityForum.tsx (placeholder)
│     ├─ LegalHelp.tsx (placeholder)
│     ├─ UnsafeAreaReporting.tsx (placeholder)
│     ├─ POSHSupport.tsx (placeholder)
│     ├─ DigitalEvidenceLocker.tsx (placeholder)
│     └─ AdminDashboard.tsx (placeholder)
```

## State Management

```
Zustand Store (authStore.ts)
│
├─ user: {
│  ├─ id
│  ├─ name
│  ├─ email
│  ├─ phone
│  ├─ role: 'user'|'admin'|'ngo'
│  ├─ emergencyContacts: [{name, phone}]
│  └─ isLocationSharingEnabled
│
├─ token: string (JWT)
│
├─ login(user, token) - Store user & token
├─ logout() - Clear user & token
└─ updateUser(user) - Update user profile
```

## Security Layers

```
┌─────────────────────────────────────────┐
│        Application Layer (React)        │
│  - Input validation                     │
│  - Secure state management              │
│  - HTTPS enforcement                    │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      Transport Layer (CORS + HTTPS)     │
│  - CORS policy enforcement              │
│  - Origin validation                    │
│  - HTTPS encryption                     │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      API Layer (Express Middleware)     │
│  - JWT verification                     │
│  - Input sanitization                   │
│  - Rate limiting                        │
│  - Error handling                       │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      Database Layer (MongoDB)           │
│  - Password hashing (bcryptjs)          │
│  - Field-level encryption (if needed)   │
│  - Access control                       │
│  - Query validation                     │
└─────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────┐
│   User Browser      │
│  (Client Device)    │
└──────────┬──────────┘
           │ HTTPS
           │
    ┌──────▼──────────────────────────────┐
    │    CDN (Vercel/Netlify)             │
    │  - Frontend React App               │
    │  - Static assets caching            │
    │  - Global edge locations            │
    └──────┬──────────────────────────────┘
           │ HTTPS
           │
    ┌──────▼──────────────────────────────┐
    │  Backend API (Heroku/Railway)       │
    │  - Express.js server                │
    │  - Environment variables            │
    │  - Horizontal scaling ready         │
    └──────┬──────────────────────────────┘
           │
    ┌──────▼──────────────────────────────┐
    │  MongoDB Atlas (Cloud DB)           │
    │  - Managed MongoDB service          │
    │  - Automatic backups                │
    │  - Replication & sharding           │
    └──────────────────────────────────────┘
```

---

This architecture ensures:
✅ Separation of concerns
✅ Scalability
✅ Security
✅ Real-time capabilities
✅ Easy maintenance and updates
