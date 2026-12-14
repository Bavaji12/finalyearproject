import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Activity, Bell, ChevronRight, Cpu, Gauge, LogOut, Settings, Shield, ShieldAlert, SlidersHorizontal, Radio } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/dashboard', label: 'Overview', icon: Gauge },
  { to: '/devices', label: 'Devices', icon: Radio },
  { to: '/detection', label: 'Packet Analysis', icon: Activity },
  { to: '/simulation', label: 'Simulation Lab', icon: ShieldAlert },
  { to: '/threats', label: 'Threat Intelligence', icon: Shield },
  { to: '/alerts', label: 'Alerts', icon: Bell },
  { to: '/model', label: 'Model Performance', icon: Cpu },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#080B14] text-slate-100 md:flex">
      <aside className="fixed z-30 inset-y-0 left-0 hidden w-[236px] border-r border-slate-800/70 bg-[#0D1321] md:flex md:flex-col">
        <button onClick={() => navigate('/dashboard')} className="flex h-16 items-center gap-3 border-b border-slate-800/70 px-5 text-left">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 shadow-[0_0_22px_rgba(59,130,246,.28)]"><Shield size={19} /></span>
          <span><b className="block text-sm tracking-wide">Z-WAVE</b><small className="text-[10px] font-bold text-cyan-400 tracking-[.22em]">GUARDIAN</small></span>
        </button>
        <nav className="scrollbar flex-1 space-y-1 overflow-y-auto p-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${isActive ? 'bg-blue-600/15 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}`}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-800/70 p-3">
          <div className="mb-2 flex items-center gap-3 rounded-lg px-3 py-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-700 text-xs font-bold">{user?.name?.[0] || 'U'}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{user?.name}</p><p className="truncate text-xs text-slate-500">{user?.email}</p></div>
          </div>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400"><LogOut size={17} />Sign out</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 md:ml-[236px]">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-800/70 bg-[#080B14]/95 px-5 backdrop-blur md:px-7">
          <div className="flex items-center gap-2 text-sm text-slate-400"><SlidersHorizontal size={16} /><span>Security Operations</span><ChevronRight size={14} /></div>
          <div className="flex items-center gap-3"><span className="badge bg-emerald-500/10 text-emerald-400"><span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400" />System online</span></div>
        </header>
        <div className="p-5 md:p-7"><Outlet /></div>
      </main>
    </div>
  )
}
