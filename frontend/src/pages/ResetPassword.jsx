
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  CheckCircle
} from 'lucide-react'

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
    <div className="min-h-screen bg-[#090D18] text-white flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md">

        <div className="flex justify-center items-center gap-3 mb-8">
          <ShieldCheck size={38} className="text-blue-500" />
          <h1 className="text-3xl font-bold tracking-widest">
            LATTICE
          </h1>
        </div>

        <div className="bg-[#121A2B] border border-slate-700 rounded-2xl p-8 shadow-2xl">

          {!updated ? (
            <>
              <div className="text-center mb-7">
                <Lock size={38} className="text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold">
                  Reset Your Password
                </h2>
                <p className="text-slate-400 text-sm mt-3">
                  Create a new password for your LATTICE account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm mb-2 text-slate-300">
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
                      className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 px-4 pr-12 outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-300">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      required
                      className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 px-4 pr-12 outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3.5 text-slate-400"
                    >
                      {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400">
                  Use at least 8 characters.
                </p>

                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition"
                >
                  Update Password
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <CheckCircle size={55} className="text-green-400 mx-auto mb-5" />
              <h2 className="text-2xl font-bold">
                Password Updated!
              </h2>
              <p className="text-slate-400 text-sm mt-3">
                Your password has been updated in this demo.
              </p>
              <p className="text-slate-500 text-xs mt-3">
                Actual password changes require backend verification.
              </p>
              <Link
                to="/login"
                className="block mt-7 bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold"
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
