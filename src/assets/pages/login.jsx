
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Login failed')
        return
      }

      localStorage.setItem('user', JSON.stringify(data.user)) 
      window.location.href = '/dashboard'      
    }
     catch (error) {
      setMessage('Backend server se connection nahi ho saka.')
    } 
    finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-100 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-violet-700 text-white p-12">

          <Link to="/" className="text-3xl font-bold">
            Skill<span className="text-violet-200">Proof.</span>
          </Link>

          <div>
            <Sparkles size={42} className="mb-6 text-violet-200" />

            <h1 className="text-4xl font-bold leading-tight">
              Your skills.
              <br />
              Your future.
              <br />
              Your proof.
            </h1>

            <p className="mt-6 text-violet-100 leading-relaxed">
              Verify your abilities, discover new opportunities
              and build a professional profile employers can trust.
            </p>
          </div>

          <p className="text-sm text-violet-200">
            Analyze • Verify • Prove
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12">

          <div className="flex justify-between items-center mb-10 md:hidden">
            <Link to="/" className="text-2xl font-bold text-violet-700">
              SkillProof.
            </Link>
            <ShieldCheck className="text-violet-700" size={28} />
          </div>

          <div className="mb-8">
            <p className="text-violet-700 font-semibold text-sm">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Login to your account
            </h2>

            <p className="text-slate-500 mt-3">
              Enter your details to access your Skill Proof dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <div className="flex items-center border rounded-xl px-4 focus-within:border-violet-600">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  placeholder="Enter your password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            </div>

            <div className="flex items-center justify-between text-sm mb-7">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="accent-violet-700" />
                Remember me
              </label>

              <a href="#" className="text-violet-700 font-semibold">
                Forgot password?
              </a>
            </div>

            {message && (
              <p className="mb-5 text-center text-sm font-semibold text-violet-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-700 hover:bg-violet-800 disabled:opacity-60 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              {loading ? 'Logging in...' : 'Login to Account'}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="text-center text-slate-500 mt-8 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="text-violet-700 font-bold">
              Create Account
            </Link>
          </p>

          <div className="text-center mt-10 text-xs text-slate-400">
            © 2026 Skill Proof. All rights reserved.
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login
