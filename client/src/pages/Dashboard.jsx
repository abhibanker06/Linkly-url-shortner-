import { useState,useEffect } from 'react'
import Navbar from '../components/Navbar'
import Home from '../components/Dashboard/Home'
import Links from '../components/Dashboard/Links'
import QR from '../components/Dashboard/QR'
import Analytics from '../components/Dashboard/Analytics'
import Settings from '../components/Dashboard/Settings'

const SidebarItem = ({ icon, label, active = false, upcoming = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
      active
        ? 'bg-lime-100 text-slate-950'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
    }`}
  >
    <span className="h-5 w-5" aria-hidden="true">{icon}</span>
    <span className="flex-1">{label}</span>
    {upcoming && (
      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
        Soon
      </span>
    )}
  </button>
)

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState(
    ()=>localStorage.getItem('activeSection') || 'Home'
  );
  const sections={
    Home,
    Links,
    'QR Codes': QR,
    Analytics,
    Settings
  }

  
  const ActiveSection = sections[activeSection];
  
  useEffect(()=>{
    localStorage.setItem('activeSection',activeSection)
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Navbar />

      <div className="mx-auto flex max-w-[1600px]">
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-6 lg:block">
          <button
            type="button"
            className="mb-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Create new
          </button>

          <nav aria-label="Dashboard navigation" className="space-y-1">
            <SidebarItem
              active={activeSection === 'Home'}
              label="Home"
              onClick={() => setActiveSection('Home')}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></svg>}
            />
            <SidebarItem
              label="Links"
              active={activeSection === 'Links'}
              onClick={() => setActiveSection('Links')}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 20.07l1.15-1.15" /></svg>}
            />
            <SidebarItem
              upcoming
              label="QR Codes"
              active={activeSection === 'QR Codes'}
              onClick={() => setActiveSection('QR Codes')}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 21h3" /></svg>}
            />
            <SidebarItem
              upcoming
              label="Analytics"
              active={activeSection === 'Analytics'}
              onClick={() => setActiveSection('Analytics')}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 20V10M12 20V4M19 20v-7" /></svg>}
            />

            <div className="my-4 border-t border-slate-200" />

            <SidebarItem
              label="Settings"
              active={activeSection === 'Settings'}
              onClick={() => setActiveSection('Settings')}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 8.96 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.08A1.7 1.7 0 0 0 4.6 8.96a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3h4v.08A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" /></svg>}
            />
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <ActiveSection activeSection={activeSection} />
        </main>
      </div>
    </div>
  )
}

export default Dashboard
