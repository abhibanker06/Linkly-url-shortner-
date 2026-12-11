import { useState } from 'react'
import Navbar from '../components/Landing page/Navbar'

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
  const [longUrl, setLongUrl] = useState('')
  const [activeSection, setActiveSection] = useState('Home')

  const handleSubmit = (event) => {
    event.preventDefault()
  }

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
          {activeSection !== 'Home' ? (
            <div className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-6xl place-items-center">
              <div className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-lime-100 text-lime-700">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                </span>
                <p className="mt-5 text-sm font-semibold text-lime-700">{activeSection}</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">Coming Soon</h1>
                <p className="mt-3 text-sm text-slate-600">This section is being prepared for you.</p>
              </div>
            </div>
          ) : (
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-semibold text-lime-700">Dashboard</p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Create something short.</h1>
                <p className="mt-2 text-sm text-slate-600">Turn a long URL into a clean link that is easy to share.</p>
              </div>
              <button
                type="button"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                View all links
              </button>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime-100 text-lime-700">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.15" />
                    <path d="M14 11a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 20.07l1.15-1.15" />
                  </svg>
                </span>
                <div>
                  <h2 className="font-semibold">Create a short link</h2>
                  <p className="text-xs text-slate-500">Paste your destination URL below.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <label htmlFor="long-url" className="mb-2 block text-sm font-semibold text-slate-800">
                  Long URL
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="long-url"
                    type="url"
                    value={longUrl}
                    onChange={(event) => setLongUrl(event.target.value)}
                    required
                    placeholder="https://example.com/your-long-url"
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-lime-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-300"
                  >
                    Create link
                  </button>
                </div>
              </form>

              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="text-slate-500">Custom aliases and branded links are coming soon.</span>
                <span className="font-medium text-slate-700">0 of 50 links used this month</span>
              </div>
            </section>

            <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold">Recent links</h2>
                    <p className="mt-1 text-sm text-slate-500">Your latest short links will appear here.</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">0 links</span>
                </div>
                <div className="grid min-h-44 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
                  <div>
                    <span className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8"><path d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 20.07l1.15-1.15" /></svg>
                    </span>
                    <p className="text-sm font-medium text-slate-700">No links yet</p>
                    <p className="mt-1 text-xs text-slate-500">Create your first short link above.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime-300">Monthly usage</p>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-semibold">0</p>
                    <p className="mt-1 text-sm text-slate-400">of 50 links used</p>
                  </div>
                  <span className="text-sm font-semibold text-lime-300">0%</span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-0 rounded-full bg-lime-400" />
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-300">
                  Your free plan gives you 50 short links every month.
                </p>
              </div>
            </section>
          </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard
