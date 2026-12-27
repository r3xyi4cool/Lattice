
import { Routes, Route, Navigate } from 'react-router-dom'

// Main pages
import Landing from './pages/Landing.jsx'
import Auth from './pages/Auth.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Chat from './pages/Chat.jsx'

// Profile pages
import MyProfile from './pages/profile/MyProfile.jsx'
import Settings from './pages/profile/Settings.jsx'
import Security from './pages/profile/Security.jsx'
import Notifications from './pages/profile/Notifications.jsx'
import Appearance from './pages/profile/Appearance.jsx'
import Help from './pages/profile/Help.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/chat" element={<Chat />} />

      <Route path="/profile" element={<MyProfile />} />
      <Route path="/profile/settings" element={<Settings />} />
      <Route path="/profile/security" element={<Security />} />
      <Route path="/profile/notifications" element={<Notifications />} />
      <Route path="/profile/appearance" element={<Appearance />} />
      <Route path="/profile/help" element={<Help />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
