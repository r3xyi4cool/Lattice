import React, { useRef, useState } from 'react';
import { Eye, EyeOff, Lock, Menu, ShieldCheck, X } from 'lucide-react';

function Landing({ onAuthSubmit }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const isSignUp = authMode === 'signup';

  const openAuthMode = (nextMode) => {
    setAuthMode(nextMode);
    setFeedback(null);
    setMenuOpen(false);
    const targetRef = nextMode === 'signup' ? nameRef : emailRef;
    targetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => targetRef.current?.focus(), 180);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      if (!fullName.trim() || !email.trim() || !password.trim()) {
        setFeedback({ type: 'error', text: 'Please complete all fields to sign up.' });
        return;
      }
      if (password !== confirmPassword) {
        setFeedback({ type: 'error', text: 'Passwords do not match.' });
        return;
      }
    } else if (!email.trim() || !password.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your username/email and password.' });
      return;
    }

    if (onAuthSubmit) {
      onAuthSubmit({
        mode: authMode,
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        rememberMe,
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: isSignUp
        ? `Account created for "${email.trim()}" (UI preview).`
        : `Signed in as "${email.trim()}" (UI preview).`,
    });
  };

  return (
    <div
      style={{
        '--fresh-sky': '#00a6fb',
        '--steel-blue': '#0582ca',
        '--baltic-blue': '#006494',
        '--deep-space-blue': '#003554',
        '--ink-black': '#051923',
      }}
      className="min-h-screen bg-[#051923] text-white"
    >
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#006494]/50 bg-[#051923]/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-[#00a6fb]" />
            <span className="text-xl font-bold tracking-widest text-[#00a6fb]">
              LATTICE
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-sky-100/80 md:flex">
            <a href="#home" className="transition hover:text-[#00a6fb]">Home</a>
            <a href="#features" className="transition hover:text-[#00a6fb]">Features</a>
            <a href="#about" className="transition hover:text-[#00a6fb]">About</a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openAuthMode('signin')}
              className="hidden cursor-pointer rounded-lg border border-[#00a6fb] px-4 py-2 text-sm font-semibold text-[#00a6fb] transition hover:bg-[#003554] sm:inline-block"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuthMode('signup')}
              className="cursor-pointer rounded-lg bg-[#0582ca] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00a6fb]"
            >
              Sign Up
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-lg border border-[#006494] bg-[#003554] p-2 text-[#00a6fb] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#006494]/50 bg-[#051923] px-6 py-3 md:hidden">
            <div className="flex flex-col gap-2 text-sm">
              <a href="#home" onClick={() => setMenuOpen(false)} className="py-1.5 text-sky-100/85 hover:text-[#00a6fb]">Home</a>
              <a href="#features" onClick={() => setMenuOpen(false)} className="py-1.5 text-sky-100/85 hover:text-[#00a6fb]">Features</a>
              <a href="#about" onClick={() => setMenuOpen(false)} className="py-1.5 text-sky-100/85 hover:text-[#00a6fb]">About</a>
              <button
                type="button"
                onClick={() => openAuthMode('signin')}
                className="py-1.5 text-left font-semibold text-[#00a6fb]"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero + Sign In / Sign Up Card */}
      <section
        id="home"
        className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24"
      >
        <div className="text-center lg:col-span-7 lg:text-left">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#00a6fb] uppercase">
            Next Generation Secure Communication
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Communication Beyond
            <span className="block text-[#00a6fb]">Quantum Boundaries.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-sky-100/75 sm:text-lg lg:mx-0">
            Experience a new standard of secure communication powered by
            post-quantum cryptography.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={() => openAuthMode('signup')}
              className="cursor-pointer rounded-lg bg-[#0582ca] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#00a6fb]"
            >
              Get Started →
            </button>
            <a
              href="#features"
              className="rounded-lg border border-[#006494] bg-[#003554]/50 px-7 py-3.5 text-sm font-semibold text-sky-100 transition hover:border-[#00a6fb] hover:text-[#00a6fb]"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Auth Card */}
        <div id="auth" className="lg:col-span-5">
          <div className="rounded-2xl border border-[#006494] bg-[#003554]/65 p-7 shadow-xl">
            {/* Sign In / Sign Up Tabs */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#006494] bg-[#051923] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setFeedback(null);
                }}
                className={`cursor-pointer rounded-lg py-2 text-sm font-semibold transition ${
                  !isSignUp
                    ? 'bg-[#0582ca] text-white'
                    : 'text-sky-100/75 hover:text-[#00a6fb]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setFeedback(null);
                }}
                className={`cursor-pointer rounded-lg py-2 text-sm font-semibold transition ${
                  isSignUp
                    ? 'bg-[#0582ca] text-white'
                    : 'text-sky-100/75 hover:text-[#00a6fb]'
                }`}
              >
                Sign Up
              </button>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-white">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="mt-1 text-sm text-sky-100/70">
              {isSignUp
                ? 'Sign up to get started with LATTICE.'
                : 'Sign in to continue to LATTICE.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              {isSignUp && (
                <div>
                  <label
                    htmlFor="fullname"
                    className="mb-1.5 block text-xs font-semibold text-sky-100/85"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameRef}
                    id="fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-lg border border-[#006494] bg-[#051923] px-3.5 py-2.5 text-sm text-white placeholder-sky-200/35 focus:border-[#00a6fb] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-sky-100/85"
                >
                  Username or Email
                </label>
                <input
                  ref={emailRef}
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#006494] bg-[#051923] px-3.5 py-2.5 text-sm text-white placeholder-sky-200/35 focus:border-[#00a6fb] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-sky-100/85"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-[#006494] bg-[#051923] py-2.5 pr-11 pl-3.5 text-sm text-white placeholder-sky-200/35 focus:border-[#00a6fb] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Toggle password visibility"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#00a6fb]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {isSignUp ? (
                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-1.5 block text-xs font-semibold text-sky-100/85"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full rounded-lg border border-[#006494] bg-[#051923] px-3.5 py-2.5 text-sm text-white placeholder-sky-200/35 focus:border-[#00a6fb] focus:outline-none"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-sky-100/75">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 accent-[#00a6fb]"
                    />
                    Remember me
                  </label>
                  <span className="text-[#00a6fb]">Protected session</span>
                </div>
              )}

              {feedback && (
                <div
                  className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'border-amber-400/50 bg-amber-500/10 text-amber-200'
                      : 'border-[#00a6fb]/60 bg-[#051923] text-[#00a6fb]'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-[#00a6fb] px-5 py-3 text-sm font-semibold text-[#051923] transition hover:bg-[#0582ca] hover:text-white"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-[#006494]/40 bg-[#003554]/25 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Built for Your Security</h2>
            <p className="mt-3 text-sm text-sky-100/75 sm:text-base">
              Simple, reliable protection designed for modern private communication.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#006494]/70 bg-[#003554]/50 p-7 transition hover:border-[#00a6fb]">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0582ca]/25 text-[#00a6fb]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#00a6fb]">
                Post-Quantum Security
              </h3>
              <p className="text-sm leading-relaxed text-sky-100/75">
                Designed around cryptographic techniques intended to resist attacks from future quantum computers.
              </p>
            </div>

            <div className="rounded-xl border border-[#006494]/70 bg-[#003554]/50 p-7 transition hover:border-[#00a6fb]">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0582ca]/25 text-[#00a6fb]">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#00a6fb]">
                Secure Messaging
              </h3>
              <p className="text-sm leading-relaxed text-sky-100/75">
                A fast, dependable messaging experience built to keep private conversations protected end to end.
              </p>
            </div>

            <div className="rounded-xl border border-[#006494]/70 bg-[#003554]/50 p-7 transition hover:border-[#00a6fb]">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0582ca]/25 text-[#00a6fb]">
                <EyeOff className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#00a6fb]">
                Privacy First
              </h3>
              <p className="text-sm leading-relaxed text-sky-100/75">
                Privacy-focused design with security and minimal data exposure at the center of every interaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#006494]/60 bg-[#003554]/40 p-8 text-center sm:p-10">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#00a6fb] uppercase">
            About LATTICE
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Simple Interface. Strong Cryptography.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-sky-100/75 sm:text-base">
            LATTICE brings post-quantum security into a clean, everyday chat
            experience—combining straightforward sign-in, responsive design,
            and future-ready encryption without unnecessary complexity.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#006494]/50 py-8 text-center text-sm text-sky-100/60">
        © 2026 LATTICE. Secure Communication for the Future.
      </footer>
    </div>
  );
}

export default Landing;