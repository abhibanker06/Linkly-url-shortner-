import React from 'react'

const Analytics = ({activeSection}) => {
  return (
    <div>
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
    </div>
  )
}

export default Analytics
