import {useState} from 'react';
import axios from 'axios';


const Home = () => {
    const [longUrl, setLongUrl] = useState('')
    const [shortUrl, setShortUrl] = useState('');
    const [loading, setLoading] = useState(false);  

    const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true);

    try{
        const res = await axios.post(`${import.meta.env.VITE_API}/shortUrl/create`, {url: longUrl },{ withCredentials: true });
       
        setShortUrl(res.data.shortUrl);

        setLongUrl('');

    }catch(error){
        console.error("Error creating short URL:", error.response?.data?.message || error.message);
    }finally{
        setLoading(false);
    }
  }


  return (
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
                onChange={(e) => setLongUrl(e.target.value)}
                required
                placeholder="https://example.com/your-long-url"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20"
                />
                <button
                type="submit"
                disabled={loading}
                className="w-30 flex items-center justify-center rounded-lg bg-lime-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {loading ? (
                        <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                    ): "Create link" }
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
  )
}

export default Home
