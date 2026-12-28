import { useEffect, useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  Moon,
  QrCode,
  Sun,
  Users,
} from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import { SignupPage } from './pages/SignupPage'
import { DashboardPage } from './pages/DashboardPage'

function LandingPage() {
  const [darkMode, setDarkMode] = useState(
    () => window.localStorage.getItem('acro-theme') === 'dark',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('acro-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="AcroConnect home">
            <span className="grid size-10 place-items-center rounded-xl bg-violet-600 text-lg font-black text-white shadow-lg shadow-violet-600/20">
              A
            </span>
            <span className="text-xl font-bold tracking-tight">AcroConnect</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              className="grid size-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              aria-label={darkMode ? 'Use light theme' : 'Use dark theme'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link
              to="/signup"
              className="hidden rounded-lg border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 sm:block dark:border-violet-800 dark:text-violet-300 dark:hover:bg-violet-950"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
              <CheckCircle2 size={16} />
              One campus, every event
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
              Your Campus.
              <span className="block text-violet-600">Your Events.</span>
              Your Identity.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Discover campus activities, register with ease, verify attendance,
              and keep a trusted record of every accomplishment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="rounded-xl bg-violet-600 px-6 py-3 font-bold text-white shadow-lg shadow-violet-600/20 hover:bg-violet-700"
              >
                Explore events
              </button>
              <Link
                to="/signup"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Create account
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-900/30" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Upcoming event</p>
                  <p className="mt-1 font-bold">Tech Innovation Summit</p>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  Registered
                </span>
              </div>
              <div className="grid aspect-[16/10] place-items-center rounded-2xl bg-gradient-to-br from-violet-100 to-slate-100 dark:from-violet-950 dark:to-slate-800">
                <QrCode className="size-24 text-violet-600" strokeWidth={1.4} />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  [CalendarDays, 'Events'],
                  [Users, 'Community'],
                  [CheckCircle2, 'Passport'],
                ].map(([Icon, label]) => (
                  <div
                    key={label as string}
                    className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"
                  >
                    <Icon className="mx-auto size-5 text-violet-600" />
                    <p className="mt-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                      {label as string}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:grid-cols-3 sm:px-8">
            {[
              ['Discover', 'Find events by category, department, date, and interest.'],
              ['Participate', 'Register individually or as a team and receive a QR ticket.'],
              ['Be recognized', 'Build a verified passport of achievements and certificates.'],
            ].map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                <h2 className="font-bold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  )
}

export default App
