import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SOSButton from './pages/SOSButton'
import LocationTracking from './pages/LocationTracking'
import KnowYourRights from './pages/KnowYourRights'
import Community from './pages/Community'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import PrivateRoute from './components/PrivateRoute'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<PrivateRoute />}>
            <Route path="/sos" element={<SOSButton />} />
            <Route path="/location" element={<LocationTracking />} />
            <Route path="/rights" element={<KnowYourRights />} />
            <Route path="/community" element={<Community />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
