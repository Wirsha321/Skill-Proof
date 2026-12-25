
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        <div className="hidden md:flex flex-col justify-between bg-violet-700 text-white p-12">
          <Link to="/" className="text-3xl font-bold">
            Skill<span className="text-violet-200">Proof.</span>
          </Link>

          <div>
            <Sparkles size={42} className="mb-6 text-violet-200" />
            <h1 className="text-4xl font-bold leading-tight">
              Start proving
              <br />
              what you can do.
            </h1>
            <p className="mt-6 text-violet-100 leading-relaxed">
              Create your profile, discover your strengths and
              build a future backed by verified skills.
            </p>
          </div>

          <p className="text-sm text-violet-200">
            Analyze • Verify • Prove
          </p>
        </div>

        <div className="p-8 sm:p-12">
          <div className="flex justify-between items-center mb-8 md:hidden">
            <Link to="/" className="text-2xl font-bold text-violet-700">
              SkillProof.
            </Link>
            <ShieldCheck className="text-violet-700" size={28} />
          </div>

          <div className="mb-7">
            <p className="text-violet-700 font-semibold text-sm">
              JOIN SKILL PROOF
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Create your account
            </h2>
            <p className="text-slate-500 mt-3">
              Start your skill verification journey today.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <div className="flex items-center border rounded-xl px-4 focus-within:border-violet-600">
                <User size={19} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <div className="flex items-center border rounded-xl px-4 focus-within:border-violet-600">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>
              <div className="flex items-center border rounded-xl px-4 focus-within:border-violet-600">
                <Lock size={19} className="text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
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
              <input type="checkbox" required className="mt-1 accent-violet-700" />
              I agree to the Terms of Service and Privacy Policy.
            </label>

            <button
              type="submit"
              className="w-full bg-violet-700 hover:bg-violet-800 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              Create Account
              <ArrowRight size={19} />
            </button>
          </form>

          <p className="text-center text-slate-500 mt-7 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-700 font-bold">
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
