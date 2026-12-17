
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react'
import ThemeSwitcher from '../components/ThemeSwitcher'

function Auth() {
  const [activeTab, setActiveTab] = useState('signin')
  const [showPassword, setShowPassword] = useState(false)

  const isSignIn = activeTab === 'signin'

  const handleSubmit = (e) => {
    e.preventDefault()

    alert(
      isSignIn
        ? 'Sign In interface is working!'
        : 'Sign Up interface is working!'
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center px-5 py-10 transition-colors duration-300">
      <div className="fixed top-5 right-5 z-20">
        <ThemeSwitcher />
      </div>

      <div className="w-full max-w-md">

        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text)] mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Logo */}
        <div className="flex justify-center items-center gap-3 mb-8">
          <ShieldCheck size={38} className="text-[var(--accent)]" />
          <h1 className="text-3xl font-bold tracking-widest">
            LATTICE
          </h1>
        </div>

        {/* Main Card */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 shadow-2xl">

          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold">
              {isSignIn ? 'Welcome Back!' : 'Create Your Account'}
            </h2>

            <p className="text-[var(--text-muted)] mt-2 text-sm">
              {isSignIn
                ? 'Sign in to access your secure conversations.'
                : 'Create an account to join the LATTICE network.'}
            </p>
          </div>

          {/* Sign In / Sign Up Tabs */}
          <div className="grid grid-cols-2 bg-[var(--bg)] rounded-xl p-1 mb-7">

            <button
              type="button"
              onClick={() => {
                setActiveTab('signin')
                setShowPassword(false)
              }}
              className={`py-3 rounded-lg font-semibold transition ${
                isSignIn
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('signup')
                setShowPassword(false)
              }}
              className={`py-3 rounded-lg font-semibold transition ${
                !isSignIn
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Sign Up
            </button>

          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name - Sign Up Only */}
            {!isSignIn && (
              <div>
                <label className="block text-sm mb-2 text-[var(--text-muted)]">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-3 top-3.5 text-[var(--text-subtle)]"
                  />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm mb-2 text-[var(--text-muted)]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3 top-3.5 text-[var(--text-subtle)]"
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-2 text-[var(--text-muted)]">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-3 top-3.5 text-[var(--text-subtle)]"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                  minLength={8}
                  className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 pl-11 pr-12 outline-none focus:border-[var(--accent)]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password - Sign Up Only */}
            {!isSignIn && (
              <div>
                <label className="block text-sm mb-2 text-[var(--text-muted)]">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Re-enter your password"
                  required
                  minLength={8}
                  className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 px-4 outline-none focus:border-[var(--accent)]"
                />
              </div>
            )}

            {/* Forgot Password */}
            {isSignIn && (
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm text-[var(--accent)] hover:text-[var(--accent-hover)]"
                >
                  Forgot Password?
                </Link>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] py-3 rounded-lg font-semibold transition shadow-lg shadow-[var(--accent-glow)]"
            >
              {isSignIn ? 'Sign In to LATTICE' : 'Create Account'}
            </button>

          </form>

          {/* Switch Account Option */}
          <div className="text-center mt-7 text-sm text-[var(--text-muted)]">
            {isSignIn
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => {
                setActiveTab(isSignIn ? 'signup' : 'signin')
                setShowPassword(false)
              }}
              className="text-[var(--accent)] font-semibold ml-2 hover:text-[var(--accent-hover)]"
            >
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </button>
          </div>

        </div>

        <p className="text-center text-xs text-[var(--text-subtle)] mt-6">
          Secure Communication • Privacy • Post-Quantum Cryptography
        </p>

      </div>
    </div>
  )
}

export default Auth

