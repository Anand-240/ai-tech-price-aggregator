import { NavLink, Outlet } from 'react-router-dom'

function LeftNav(){
  const item = ({isActive}) => `flex items-center justify-between px-4 py-3 rounded-xl border ${isActive?'bg-emerald-900/30 text-emerald-300 border-emerald-800':'bg-slate-900/40 border-slate-800 hover:bg-slate-800/40'} `
  return (
    <aside className="card p-3 h-full">
      <nav className="flex flex-col gap-2">
        <NavLink to="/panel/recent" className={item}>Overview</NavLink>
        <NavLink to="/panel/recent" className={item}>Recent Searches</NavLink>
        <NavLink to="/panel/alerts" className={item}>Price Alerts</NavLink>
        <NavLink to="/panel/saved" className={item}>Saved Deals</NavLink>
        <NavLink to="/panel/settings/account" className={item}>Settings</NavLink>
      </nav>
    </aside>
  )
}

export default function SettingsLayout(){
  return (
    <main className="container-page py-6 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-[70vh]">
      <div className="lg:col-span-1"><LeftNav/></div>
      <div className="lg:col-span-3 space-y-4">
        <Outlet />
      </div>
    </main>
  )
}
