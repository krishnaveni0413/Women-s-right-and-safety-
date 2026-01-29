# Application Navigation & Pages Guide

## Application URL: http://localhost:3000/

---

## Public Pages (No Login Required)

### 1. Home Page
- **URL**: `/`
- **What You See**: Welcome screen with feature overview
- **Features**: 
  - App introduction
  - Feature highlights
  - Call-to-action buttons for login/register
  - Quick info about safety features

### 2. Login Page
- **URL**: `/login`
- **What You See**: Login form
- **Fields**:
  - Email address
  - Password
- **Action**: Logs in existing user, stores JWT token
- **Next**: Redirected to home page after login

### 3. Register Page
- **URL**: `/register`
- **What You See**: Registration form
- **Fields**:
  - Full Name
  - Email address
  - Password
  - Phone number
- **Action**: Creates new user account
- **Next**: Auto-login and redirect to home page

---

## Protected Pages (Login Required)

> ⚠️ **Note**: These pages require you to be logged in. Attempting to access them without login redirects to `/login`

### 1. Emergency SOS Page
- **URL**: `/sos` (after login)
- **What You See**: Large emergency button interface
- **Key Features**:
  - **🚨 Big Red SOS Button** - Click to send emergency alert
  - **Countdown Timer** - 3-second countdown during alert
  - **Add Emergency Contacts** - Form to add trusted contacts
    - Contact Name (required)
    - Contact Phone (required)
    - Relationship (required)
  - **Contacts List** - Shows all added contacts
    - Name, Phone, Relationship
    - Delete button for each contact
  - **Alert Status** - Shows if alert sent successfully
  - **Sharing Data** - Shows what info is shared during alert
    - Current location
    - List of contacts being notified
    - Timestamp

**How to Use**:
1. Add at least 1 emergency contact first (top section)
2. Click the big red 🚨 SOS button
3. App requests your location (allow it)
4. Alert sent with your location to all added contacts
5. Countdown displays (3 seconds)

---

### 2. Location Tracking Page
- **URL**: `/location` (after login)
- **What You See**: Location tracking interface with multiple modes
- **Key Features**:
  - **Start/Stop Tracking** - Toggle real-time GPS tracking
  - **Three Tracking Modes**:
    - **Normal Mode** - Regular updates every 10 seconds
    - **Night Mode** - Updates every 30 seconds (for night safety)
    - **Panic Mode** - Rapid updates every 5 seconds (emergency)
  - **Select Contacts** - Choose who to share location with
    - Shows all emergency contacts from SOS page
    - Click to select/deselect
  - **Location Sharing Control**:
    - "Start Sharing Location" button
    - "Stop Sharing" button (when active)
  - **Real-time Data Display** - Shows:
    - Latitude/Longitude
    - Accuracy (±meters)
    - Speed (km/h)
    - Timestamp of last update
    - Sharing status
  - **Location History** - Table of last 20 locations:
    - Sequential number
    - Latitude
    - Longitude
    - Accuracy
    - Speed
    - Time recorded
  - **Safety Tips** - Best practices for using location sharing

**How to Use**:
1. Click "Start Tracking" to enable GPS
2. Select contacts you want to share with
3. Click "Start Sharing Location" to activate sharing
4. Switch modes (Normal/Night/Panic) as needed
5. Location updates send automatically at set intervals
6. Click "Stop Sharing" to disable location sharing

---

### 3. Know Your Rights Page
- **URL**: `/rights` (after login)
- **What You See**: Educational content about women's legal rights
- **Sections**:
  - Domestic Violence Rights
  - Workplace Harassment Protection
  - Cyber Crime Laws
  - Sexual Assault Laws
  - Legal Resources
  - Helpline Numbers
  - Government Resources

**How to Use**:
- Read about your rights and protections
- Note down helpful contact numbers
- Share information with others

---

### 4. Community Forum Page
- **URL**: `/community` (after login)
- **What You See**: Discussion forum interface
- **Features**:
  - **Thread List** - View community discussions
  - **Create New Thread** - Start a conversation
  - **View/Reply to Threads** - Participate in discussions
  - **Woman-Only Space** - Safe community for women to connect
  - **Topics**:
    - Experience sharing
    - Safety advice
    - Support and encouragement
    - Local resources
    - Awareness discussions

**How to Use**:
1. Browse existing threads in the list
2. Click thread to view and reply
3. Click "New Thread" to start discussion
4. Share experiences or ask for advice
5. Support other community members

---

## Site Navigation (Navbar)

Located at top of every page:

```
🏠 Home | 🚨 SOS | 📍 Location | 📚 Rights | 💬 Community | 👤 Account
```

### Quick Nav Guide
- **Home** (🏠) - Returns to home page
- **SOS** (🚨) - Emergency alert system
- **Location** (📍) - Location tracking and sharing
- **Rights** (📚) - Legal information
- **Community** (💬) - Forum and peer support
- **Account** (👤) - User profile & logout

---

## User Journey

### First Time User
```
1. Visit http://localhost:3000/
2. Click "Sign Up"
3. Register with name, email, password, phone
4. Logged in automatically
5. Add emergency contacts on SOS page
6. Test location sharing on Location page
7. Explore community and rights sections
8. Bookmark important resources
```

### Emergency Situation
```
1. Click SOS button on SOS page (or navigate to /sos)
2. Click the big red 🚨 button
3. Allow location access when prompted
4. All emergency contacts notified with your location
5. Emergency services can track your location
```

### Daily Safety Use
```
1. Turn on location tracking (Night or Normal mode)
2. Select trusted contacts
3. Start sharing location
4. Continue with your activities
5. Location updates automatically sent
6. Stop sharing when safe
```

---

## Important Features Summary

| Feature | Page | Access | Requires |
|---------|------|--------|----------|
| Emergency Alert | SOS | `/sos` | Login + Contacts |
| Location Tracking | Location | `/location` | Login + Permission |
| Contact Management | SOS | `/sos` | Login |
| Legal Info | Rights | `/rights` | Login |
| Community Chat | Community | `/community` | Login |
| Real-time Updates | Location | `/location` | GPS + Network |

---

## Permissions Required

To use all features, grant these permissions:

1. **Location Access**
   - Needed for: SOS alerts, Location tracking
   - Request: Browser will ask (click "Allow")
   - Why: To share your location with contacts

2. **Notifications** (When Implemented)
   - Needed for: Receiving alerts
   - Request: Browser will ask
   - Why: To alert you of important messages

---

## Data Stored & Shared

### Stored Locally (Your Device)
- User login information (email, name)
- Emergency contacts you add
- Location history (last 20 updates)
- JWT authentication token

### Shared When Alert Sent
- Your current location
- List of contact IDs to notify
- Timestamp of alert
- Your name/user info

### Shared During Location Tracking
- Your location coordinates
- Accuracy information
- Speed and timestamp
- Selected contact IDs

---

## Troubleshooting Navigation

### Issue: "Page not found" or blank page
**Solution**: Check you're logged in (should see navbar with all links)

### Issue: Can't access SOS or Location pages
**Solution**: 
1. Click Login in top right
2. Enter your credentials
3. Try accessing the page again

### Issue: Contacts don't appear in Location page
**Solution**:
1. Go to SOS page (`/sos`)
2. Add contacts in the form
3. Go back to Location page
4. Contacts should now appear

### Issue: Location sharing not working
**Solution**:
1. Click "Start Tracking" first
2. Allow location permission when browser asks
3. Then click "Start Sharing Location"
4. Wait a moment for first update

---

## Features Map

```
Home (/)
├── Login Gateway
│   ├── Login (/login)
│   └── Register (/register)
│
Protected Routes (require login)
├── SOS Page (/sos)
│   ├── Emergency Alert Button
│   ├── Add Contacts Form
│   └── Contacts List & Management
│
├── Location Tracking (/location)
│   ├── GPS Tracking Control
│   ├── Mode Selection (Normal/Night/Panic)
│   ├── Contact Selection
│   ├── Location Sharing Control
│   ├── Real-time Data Display
│   └── Location History Table
│
├── Know Your Rights (/rights)
│   ├── Legal Information
│   ├── Helpline Numbers
│   └── Resources
│
└── Community (/community)
    ├── Thread List
    ├── Thread Details
    └── Reply/Comment Section
```

---

## Best Practices

### For SOS Page
- ✓ Add at least 3-5 trusted contacts
- ✓ Keep contact phone numbers up to date
- ✓ Test the button with friends before emergency
- ✓ Enable location services always

### For Location Tracking
- ✓ Use Normal Mode daily (10-sec updates)
- ✓ Switch to Night Mode during night travel (30-sec updates)
- ✓ Use Panic Mode only during emergencies (5-sec updates)
- ✓ Keep battery above 20%
- ✓ Keep location services enabled

### For Community
- ✓ Be respectful to other members
- ✓ Share experiences to help others
- ✓ Read before posting (avoid duplicates)
- ✓ Report inappropriate content

---

## Quick Reference

| Want To... | Go To | Do This |
|-----------|-------|---------|
| Send Emergency Alert | `/sos` | Click big red button |
| Track Location | `/location` | Click "Start Tracking" |
| Share Location | `/location` | Click "Start Sharing" |
| Add Contact | `/sos` | Fill form and click "Add" |
| Remove Contact | `/sos` | Click delete icon |
| Read Legal Info | `/rights` | Browse sections |
| Chat with Others | `/community` | View or create thread |
| View Your Profile | `/` | Click account icon |
| Logout | `/` | Click logout button |

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Application Status**: ✅ Live and Operational
