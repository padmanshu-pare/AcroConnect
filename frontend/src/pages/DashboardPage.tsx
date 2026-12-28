import {
  CalendarDays,
  CheckCircle2,
  LogOut,
  QrCode,
  Trophy,
  UserRound,
} from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

type StoredUser = {
  _id: string
  name: string
  email: string
  role: string
  department?: string
  year?: number
}

export function DashboardPage() {
  const navigate = useNavigate()
  const token = localStorage.getItem('acro-token')
  const rawUser = localStorage.getItem('acro-user')
  let user: StoredUser | null = null

  if (rawUser) {
    try {
      user = JSON.parse(rawUser) as StoredUser
    } catch {
      localStorage.removeItem('acro-user')
    }
  }

  useEffect(() => {
    if (!token || !user) {
      navigate('/signup', { replace: true })
    }
  }, [navigate, token])

  function logout() {
    localStorage.removeItem('acro-token')
    localStorage.removeItem('acro-user')
    navigate('/')
  }

  if (!token || !user) {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-violet-600 font-black text-white">
              A
            </span>
            <span className="font-bold">AcroConnect</span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:border-red-200 hover:text-red-600 dark:border-slate-700 dark:text-slate-300"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <section className="flex flex-col justify-between gap-5 rounded-3xl bg-violet-600 p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-sm font-semibold text-violet-100">STUDENT DASHBOARD</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-3 text-violet-100">
              Your campus journey is ready to begin.
            </p>
          </div>
          <div className="grid size-20 place-items-center rounded-2xl bg-white/15">
            <UserRound size={38} />
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [CalendarDays, '0', 'Upcoming events'],
            [CheckCircle2, '0', 'Registrations'],
            [Trophy, '0', 'Achievements'],
            [QrCode, '0', 'Attendance scans'],
          ].map(([Icon, value, label]) => (
            <article
              key={label as string}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <Icon className="text-violet-600" size={22} />
              <p className="mt-5 text-3xl font-black">{value as string}</p>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {label as string}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Upcoming events</h2>
              <span className="text-sm font-semibold text-violet-600">View all</span>
            </div>
            <div className="mt-6 grid min-h-48 place-items-center rounded-xl border border-dashed border-slate-300 px-5 text-center dark:border-slate-700">
              <div>
                <CalendarDays className="mx-auto text-slate-400" size={32} />
                <p className="mt-3 font-bold">No events yet</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Published campus events will appear here.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold">Student profile</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                <dd className="mt-1 break-all font-semibold">{user.email}</dd>
              </div>
              {user.department && (
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Department</dt>
                  <dd className="mt-1 font-semibold">{user.department}</dd>
                </div>
              )}
              {user.year && (
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Year</dt>
                  <dd className="mt-1 font-semibold">Year {user.year}</dd>
                </div>
              )}
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Role</dt>
                <dd className="mt-1 font-semibold capitalize">{user.role}</dd>
              </div>
            </dl>
          </article>
        </section>
      </main>
    </div>
  )
}
