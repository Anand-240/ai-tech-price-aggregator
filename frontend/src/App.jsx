import { Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { LogIn, UserPlus } from 'lucide-react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import SettingsLayout from './layouts/SettingsLayout'
import SettingsPrivacy from './pages/SettingsPrivacy'
import SettingsSources from './pages/SettingsSources'
import SettingsAccount from './pages/SettingsAccount'
import RecentSearches from './pages/RecentSearches'
import SavedDeals from './pages/SavedDeals'
import PriceAlerts from './pages/PriceAlerts'
import SettingsAppearance from './pages/SettingsAppearance'
import SettingsNotifications from './pages/SettingsNotifications'
import SettingsAccountEdit from './pages/SettingsAccountEdit'
import { getUser, logout as doLogout } from './lib/auth'
import { useEffect, useState } from 'react'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [user, setUser] = useState(getUser())

  useEffect(() => {
    // update on route change or cross-tab login
    const onStorage = (e) => { if(e.key === 'auth_user' || e.key === 'auth_token') setUser(getUser()) }
    window.addEventListener('storage', onStorage)
    setUser(getUser())
    return () => window.removeEventListener('storage', onStorage)
  }, [location.pathname])

  function onLogout(){
    doLogout()
    setUser(null)
    navigate('/login')
  }
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="container-page h-14 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-semibold">
          <span className="h-2 w-2 rounded-full bg-brand-500"></span>
          <span>AI Tech Price Aggregator</span>
        </NavLink>
        <div className="flex items-center gap-2">
          {location.pathname !== '/panel/recent' && (
            <NavLink to="/panel/recent" className="btn-ghost text-xs sm:text-sm">Dashboard</NavLink>
          )}
          {user ? (
            <>
              <span className="hidden sm:inline text-xs text-slate-400">Logged in</span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs">{user.name}</span>
              <button className="btn-ghost" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn-ghost"><LogIn className="h-4 w-4"/>Login</NavLink>
              <NavLink to="/signup" className="btn-primary"><UserPlus className="h-4 w-4"/>Sign up</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/panel" element={<SettingsLayout />}>
          <Route path="recent" element={<RecentSearches />} />
          <Route path="alerts" element={<PriceAlerts />} />
          <Route path="saved" element={<SavedDeals />} />
          <Route path="settings">
            <Route path="privacy" element={<SettingsPrivacy />} />
            <Route path="sources" element={<SettingsSources />} />
            <Route path="account" element={<SettingsAccount />} />
            <Route path="appearance" element={<SettingsAppearance />} />
            <Route path="notifications" element={<SettingsNotifications />} />
            <Route path="account-edit" element={<SettingsAccountEdit />} />
          </Route>
        </Route>
      </Routes>
    </div>
  )
}
