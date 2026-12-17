
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Mail,
  ArrowLeft,
  CheckCircle,
  LockKeyhole
} from 'lucide-react'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
  e.preventDefault()

  if (!email.trim()) return

  setSubmitted(true)
}

  return (
    <div className="min-h-screen bg-[#090D18] text-white flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md">

        {/* Back to Sign In */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back to Sign In
        </Link>

        {/* Logo */}
        <div className="flex justify-center items-center gap-3 mb-8">
          <ShieldCheck size={38} className="text-blue-500" />

          <h1 className="text-3xl font-bold tracking-widest">
            LATTICE
          </h1>
        </div>

        {/* Main Card */}
        <div className="bg-[#121A2B] border border-slate-700 rounded-2xl p-8 shadow-2xl">

          {!submitted ? (
            <>
              <div className="flex justify-center mb-5">
                <div className="bg-blue-500/10 p-4 rounded-full">
                  <LockKeyhole
                    size={34}
                    className="text-blue-400"
                  />
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">
                  Forgot Password?
                </h2>

                <p className="text-slate-400 text-sm mt-3 leading-6">
                  Don't worry! Enter your registered email address
                  and we'll help you reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm mb-2 text-slate-300">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition"
                >
                  Send Reset Link
                </button>

              </form>
            </>
          ) : (
            <div className="text-center py-5">

              <CheckCircle
                size={55}
                className="text-green-400 mx-auto mb-5"
              />

              <h2 className="text-2xl font-bold">
                Request Submitted!
              </h2>

              <p className="text-slate-400 text-sm mt-4 leading-6">
                Your password reset request has been submitted
                for <span className="text-white">{email}</span>.
              </p>

              <p className="text-slate-500 text-xs mt-3">
                This is a frontend demonstration. Actual reset
                emails will work after backend integration.
              </p>

           <Link
  to="/reset-password"
  className="block mt-6 bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition"
>
  Continue to Reset Password
</Link>

            </div>
          )}

          <div className="border-t border-slate-700 mt-7 pt-6 text-center">
            <p className="text-sm text-slate-400">
              Remember your password?
              <Link
                to="/login"
                className="text-blue-400 hover:text-blue-300 font-semibold ml-2"
              >
                Sign In
              </Link>
            </p>
          </div>

        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          Secure Communication • Privacy • Post-Quantum Cryptography
        </p>

      </div>
    </div>
  )
}

export default ForgotPassword
