
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed. Please try again.')
      }

      setSuccess(
        data.message || 'Account created successfully! You can now login.'
      )
      setName('')
      setEmail('')
      setPassword('')
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2 border border-slate-200">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-[#172554] text-white p-12">
          <Link to="/" className="text-3xl font-bold">
            Skill<span className="text-violet-300">Proof.</span>
          </Link>

          <div>
            <Sparkles size={42} className="mb-6 text-violet-300" />
            <h1 className="text-4xl font-bold leading-tight">
              Start proving
              <br />
              what you can do.
            </h1>
            <p className="mt-6 text-blue-100 leading-relaxed">
              Create your profile, discover your strengths and
              build a future backed by verified skills.
            </p>
          </div>

          <p className="text-sm text-blue-200">
            Analyze • Verify • Prove
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12">
          <div className="flex justify-between items-center mb-8 md:hidden">
            <Link to="/" className="text-2xl font-bold text-[#172554]">
              SkillProof.
            </Link>
            <ShieldCheck className="text-[#172554]" size={28} />
          </div>

          <div className="mb-7">
            <p className="text-[#172554] font-semibold text-sm">
              JOIN SKILL PROOF
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Create your account
            </h2>
            <p className="text-slate-500 mt-3">
              Start your skill verification journey today.
            </p>
          </div>

          <form onSubmit={handleSignup}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4 focus-within:border-[#172554]">
                <User size={19} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4 focus-within:border-[#172554]">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4 focus-within:border-[#172554]">
                <Lock size={19} className="text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                  className="w-full p-4 outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Password must be at least 8 characters.
              </p>
            </div>

            <label className="flex items-start gap-2 text-sm text-slate-600 mb-6">
              <input
                type="checkbox"
                required
                className="mt-1 accent-[#172554]"
              />
              I agree to the Terms of Service and Privacy Policy.
            </label>

            {error && (
              <p className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">
                {error}
              </p>
            )}

            {success && (
              <p className="bg-green-50 text-green-700 text-sm p-3 rounded-lg mb-4">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#172554] hover:bg-[#1E3A8A] disabled:opacity-60 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="text-center text-slate-500 mt-7 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-[#172554] font-bold">
              Login
            </Link>
          </p>

          <div className="text-center mt-8 text-xs text-slate-400">
            © 2026 Skill Proof. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
