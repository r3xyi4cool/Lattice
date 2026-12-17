
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  CheckCircle
} from 'lucide-react'
import ThemeSwitcher from '../components/ThemeSwitcher'

function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [updated, setUpdated] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setUpdated(true)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center px-5 py-10 transition-colors duration-300">
      <div className="fixed top-5 right-5 z-20">
        <ThemeSwitcher />
      </div>
      <div className="w-full max-w-md">

        <div className="flex justify-center items-center gap-3 mb-8">
          <ShieldCheck size={38} className="text-[var(--accent)]" />
          <h1 className="text-3xl font-bold tracking-widest">
            LATTICE
          </h1>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 shadow-2xl">

          {!updated ? (
            <>
              <div className="text-center mb-7">
                <Lock size={38} className="text-[var(--accent)] mx-auto mb-4" />
                <h2 className="text-2xl font-bold">
                  Reset Your Password
                </h2>
                <p className="text-[var(--text-muted)] text-sm mt-3">
                  Create a new password for your LATTICE account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm mb-2 text-[var(--text-muted)]">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      minLength={8}
                      required
                      className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 px-4 pr-12 outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[var(--text-muted)]">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      required
                      className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 px-4 pr-12 outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3.5 text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-muted)]">
                  Use at least 8 characters.
                </p>

                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] py-3 rounded-lg font-semibold transition"
                >
                  Update Password
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <CheckCircle size={55} className="text-[var(--accent)] mx-auto mb-5" />
              <h2 className="text-2xl font-bold">
                Password Updated!
              </h2>
              <p className="text-[var(--text-muted)] text-sm mt-3">
                Your password has been updated in this demo.
              </p>
              <p className="text-[var(--text-subtle)] text-xs mt-3">
                Actual password changes require backend verification.
              </p>
              <Link
                to="/login"
                className="block mt-7 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] py-3 rounded-lg font-semibold"
              >
                Return to Sign In
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default ResetPassword
