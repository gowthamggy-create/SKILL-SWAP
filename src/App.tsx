import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ErrorBoundary from './components/ErrorBoundary'
import Chat from './pages/Chat'
import ChatListPage from './pages/ChatListPage'
import Home from './pages/Home'
import Login from './pages/Login'
import MutualMatches from './pages/MutualMatches'
import LearningMatches from './pages/LearningMatches'
import Onboarding from './pages/Onboarding'
import Profile from './pages/Profile'
import ProfileSetup from './pages/ProfileSetup'
import Schedule from './pages/Schedule'
import ScheduleRequest from './pages/ScheduleRequest'
import Discover from './pages/Discover'
import UserProfilePage from './pages/UserProfilePage'
import { ProfileProvider } from './context/ProfileContext'
import { ScheduleProvider } from './context/ScheduleContext'
import './styles.css'

/**
 * Root application component. Wraps pages in a mobile phone-like container and
 * provides routing for the wireframe prototype.
 */
function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ProfileProvider>
          <ScheduleProvider>
            <div className="app-phone">
              <AppRoutes />
            </div>
          </ScheduleProvider>
        </ProfileProvider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

function AppRoutes() {
  const location = useLocation()
  const hideNav = ['/onboarding', '/login', '/setup', '/'].includes(location.pathname)

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/setup" element={<ProfileSetup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/mutual-matches" element={<MutualMatches />} />
        <Route path="/learning-matches" element={<LearningMatches />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/chats" element={<ChatListPage />} />
        <Route path="/chat-list" element={<ChatListPage />} />
        <Route path="/chat/:id" element={<Chat />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/schedule/request" element={<ScheduleRequest />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/:id" element={<UserProfilePage />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>

      {!hideNav ? <Navbar /> : null}
    </>
  )
}

export default App
