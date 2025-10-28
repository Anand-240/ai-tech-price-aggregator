import { Home, Bookmark, Settings, LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function Sidebar(){
  const link = 'flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800'
  return (
    <aside className="card p-3 h-fit sticky top-20">
      <nav className="flex flex-col gap-1">
        <NavLink to="/" className={link}><Home className="h-4 w-4"/>Overview</NavLink>
        <button className={link}><Bookmark className="h-4 w-4"/>Favorites</button>
        <button className={link}><Settings className="h-4 w-4"/>Settings</button>
        <div className="border-t border-slate-800 my-2"></div>
        <button className={link}><LogOut className="h-4 w-4"/>Logout</button>
      </nav>
    </aside>
  )
}
