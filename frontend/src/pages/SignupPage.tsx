import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Eye, EyeOff, LoaderCircle, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { apiRequest, type ApiError } from '../lib/api'

const signupSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your full name'),
    email: z.string().trim().email('Enter a valid college email'),
    collegeId: z.string().trim().min(3, 'Enter your college ID').toUpperCase(),
    department: z.string().trim().min(2, 'Enter your department'),
    year: z.string().optional(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Include an uppercase letter')
      .regex(/[a-z]/, 'Include a lowercase letter')
      .regex(/[0-9]/, 'Include a number'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

type SignupForm = z.infer<typeof signupSchema>

type RegisterResponse = {
  token: string
  user: {
    _id: string
    name: string
    email: string
    role: string
  }
}

export function SignupPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  })

  async function onSubmit(values: SignupForm) {
    setServerError('')

    try {
      const { confirmPassword, year, ...payload } = values
      void confirmPassword
      const data = await apiRequest<RegisterResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          ...payload,
          year: year ? Number(year) : undefined,
        }),
      })

      localStorage.setItem('acro-token', data.token)
      localStorage.setItem('acro-user', JSON.stringify(data.user))
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setServerError(
        (error as ApiError).message || 'Could not create your account',
      )
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-violet-950'

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-violet-600 dark:text-slate-300"
        >
          <ArrowLeft size={16} />
          Back to AcroConnect
        </Link>

        <div className="mt-8 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="hidden bg-violet-600 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="grid size-12 place-items-center rounded-2xl bg-white/15 text-xl font-black">
                A
              </div>
              <h1 className="mt-8 text-4xl font-black tracking-tight">
                Join your campus community.
              </h1>
              <p className="mt-4 leading-7 text-violet-100">
                Create one account for events, registrations, attendance, and your
                verified activity passport.
              </p>
            </div>
          </aside>

          <section className="p-6 sm:p-10">
            <div>
              <p className="text-sm font-bold text-violet-600">STUDENT ACCOUNT</p>
              <h2 className="mt-2 text-3xl font-black">Create your account</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Use your official college details.
              </p>
            </div>

            {serverError && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
              >
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Full name
                  <input
                    {...register('name')}
                    className={inputClass}
                    placeholder="Padman"
                  />
                  {errors.name && (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.name.message}
                    </span>
                  )}
                </label>

                <label className="text-sm font-semibold">
                  College ID
                  <input
                    {...register('collegeId')}
                    className={inputClass}
                    placeholder="CSE2024001"
                  />
                  {errors.collegeId && (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.collegeId.message}
                    </span>
                  )}
                </label>
              </div>

              <label className="block text-sm font-semibold">
                College email
                <input
                  {...register('email')}
                  type="email"
                  className={inputClass}
                  placeholder="you@college.edu"
                />
                {errors.email && (
                  <span className="mt-1 block text-xs text-red-600">
                    {errors.email.message}
                  </span>
                )}
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Department
                  <input
                    {...register('department')}
                    className={inputClass}
                    placeholder="Computer Science"
                  />
                  {errors.department && (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.department.message}
                    </span>
                  )}
                </label>

                <label className="text-sm font-semibold">
                  Year
                  <select {...register('year')} className={inputClass}>
                    <option value="">Select year</option>
                    {[1, 2, 3, 4, 5, 6].map((year) => (
                      <option key={year} value={year}>
                        Year {year}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Password
                  <span className="relative block">
                    <input
                      {...register('password')}
                      type={showPassword ? 'text' : 'password'}
                      className={inputClass}
                      placeholder="At least 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </span>
                  {errors.password && (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.password.message}
                    </span>
                  )}
                </label>

                <label className="text-sm font-semibold">
                  Confirm password
                  <input
                    {...register('confirmPassword')}
                    type={showPassword ? 'text' : 'password'}
                    className={inputClass}
                  />
                  {errors.confirmPassword && (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.confirmPassword.message}
                    </span>
                  )}
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-violet-600/20 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <LoaderCircle className="animate-spin" size={18} />
                ) : (
                  <UserPlus size={18} />
                )}
                {isSubmitting ? 'Creating account...' : 'Create account'}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
