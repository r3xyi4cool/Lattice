
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Mail,
  ArrowLeft,
  CheckCircle,
  LockKeyhole
} from 'lucide-react'
import ThemeSwitcher from '../components/ThemeSwitcher'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
  e.preventDefault()

  if (!email.trim()) return

  setSubmitted(true)
}

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center px-5 py-10 transition-colors duration-300">
      <div className="fixed top-5 right-5 z-20">
        <ThemeSwitcher />
      </div>

      <div className="w-full max-w-md">

        {/* Back to Sign In */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text)] mb-8"
        >
          <ArrowLeft size={18} />
          Back to Sign In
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

          {!submitted ? (
            <>
              <div className="flex justify-center mb-5">
                <div className="bg-[var(--accent-soft)] p-4 rounded-full">
                  <LockKeyhole
                    size={34}
                    className="text-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">
                  Forgot Password?
                </h2>

                <p className="text-[var(--text-muted)] text-sm mt-3 leading-6">
                  Don't worry! Enter your registered email address
                  and we'll help you reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] py-3 rounded-lg font-semibold transition"
                >
                  Send Reset Link
                </button>

              </form>
            </>
          ) : (
            <div className="text-center py-5">

              <CheckCircle
                size={55}
                className="text-[var(--accent)] mx-auto mb-5"
              />

              <h2 className="text-2xl font-bold">
                Request Submitted!
              </h2>

              <p className="text-[var(--text-muted)] text-sm mt-4 leading-6">
                Your password reset request has been submitted
                for <span className="text-[var(--text)]">{email}</span>.
              </p>

              <p className="text-[var(--text-subtle)] text-xs mt-3">
                This is a frontend demonstration. Actual reset
                emails will work after backend integration.
              </p>

           <Link
  to="/reset-password"
  className="block mt-6 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] py-3 rounded-lg font-semibold transition"
>
  Continue to Reset Password
</Link>

            </div>
          )}

          <div className="border-t border-[var(--border)] mt-7 pt-6 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              Remember your password?
              <Link
                to="/login"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold ml-2"
              >
                Sign In
              </Link>
            </p>
          </div>

        </div>

        <p className="text-center text-xs text-[var(--text-subtle)] mt-6">
          Secure Communication • Privacy • Post-Quantum Cryptography
        </p>

      </div>
    </div>
  )
}

export default ForgotPassword
