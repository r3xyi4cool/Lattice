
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
    <div className="min-h-screen bg-[#090D18] text-white flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md">

        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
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

          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold">
              {isSignIn ? 'Welcome Back!' : 'Create Your Account'}
            </h2>

            <p className="text-slate-400 mt-2 text-sm">
              {isSignIn
                ? 'Sign in to access your secure conversations.'
                : 'Create an account to join the LATTICE network.'}
            </p>
          </div>

          {/* Sign In / Sign Up Tabs */}
          <div className="grid grid-cols-2 bg-[#090D18] rounded-xl p-1 mb-7">

            <button
              type="button"
              onClick={() => {
                setActiveTab('signin')
                setShowPassword(false)
              }}
              className={`py-3 rounded-lg font-semibold transition ${
                isSignIn
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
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
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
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
                <label className="block text-sm mb-2 text-slate-300">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-3 top-3.5 text-slate-500"
                  />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Email */}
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
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-2 text-slate-300">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-500"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                  minLength={8}
                  className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 pl-11 pr-12 outline-none focus:border-blue-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-white"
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
                <label className="block text-sm mb-2 text-slate-300">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Re-enter your password"
                  required
                  minLength={8}
                  className="w-full bg-[#090D18] border border-slate-700 rounded-lg py-3 px-4 outline-none focus:border-blue-500"
                />
              </div>
            )}

            {/* Forgot Password */}
            {isSignIn && (
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Forgot Password?
                </Link>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition shadow-lg shadow-blue-600/20"
            >
              {isSignIn ? 'Sign In to LATTICE' : 'Create Account'}
            </button>

          </form>

          {/* Switch Account Option */}
          <div className="text-center mt-7 text-sm text-slate-400">
            {isSignIn
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => {
                setActiveTab(isSignIn ? 'signup' : 'signin')
                setShowPassword(false)
              }}
              className="text-blue-400 font-semibold ml-2 hover:text-blue-300"
            >
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </button>
          </div>

        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          Secure Communication • Privacy • Post-Quantum Cryptography
        </p>

      </div>
    </div>
  )
}

export default Auth

