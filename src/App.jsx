
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import Login from './assets/pages/login'
import Signup from './assets/pages/signup'
import Dashboard from './assets/pages/dashboard'
import ResumeAnalysis from './assets/pages/ResumeAnalysis'
import SkillVerification from './assets/pages/SkillVerification'
import PublicProfile from './assets/pages/Public profile'
import LearningRoadmap from './assets/pages/LearningRoadmap'
function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b">
        <Link to="/" className="text-2xl font-bold text-violet-700">
          Skill<span className="text-slate-900">Proof.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#how">How It Works</a>
        </div>

        <div className="hidden md:flex gap-3">
          <Link to="/login" className="px-5 py-2 text-violet-700 font-semibold">
            Login
          </Link>
          <Link to="/signup" className="bg-violet-700 text-white px-5 py-2 rounded-lg">
            Get Started
          </Link>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 p-6 border-b">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <Link to="/login">Login</Link>
          <Link to="/signup">Get Started</Link>
        </div>
      )}

      <section id="home" className="px-6 md:px-16 py-24 bg-gradient-to-br from-violet-50 via-white to-purple-100">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-violet-100 text-violet-700 px-5 py-2 rounded-full text-sm font-semibold mb-7">
            AI-Powered Skill Verification Platform
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Don't Just Claim Your Skills.
            <span className="text-violet-700"> Prove Them.</span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mt-7">
            Discover your skill gaps, verify your abilities and build
            a profile that proves what you can really do.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link to="/resume-analysis" className="bg-violet-700 text-white px-8 py-4 rounded-xl font-semibold">
              Analyze My Skills →
            </Link>
            <a href="#features" className="border border-violet-300 px-8 py-4 rounded-xl font-semibold">
              Explore Features
            </a>
          </div>

          <p className="text-sm text-slate-500 mt-6">Analyze • Verify • Prove</p>
        </div>
      </section>

      <section id="features" className="px-6 md:px-16 py-20">
        <div className="text-center mb-14">
          <p className="text-violet-700 font-semibold">OUR FEATURES</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Everything You Need to Prove Your Skills
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ['📄', 'Resume Analysis', 'Upload your resume and discover your skills.', '/resume-analysis'],
            ['🎯', 'Skill Gap Analysis', 'Find the skills you need to improve.', '/resume-analysis'],
            ['🏆', 'Skill Verification', 'Take assessments and verify your abilities.', '/skill-verification'],
          ].map(([icon, title, description, path]) => (
            <Link to={path} key={title} className="p-8 rounded-2xl border hover:shadow-xl transition">
              <div className="text-4xl mb-5">{icon}</div>
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-slate-600">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="how" className="bg-violet-50 px-6 md:px-16 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">How Skill Proof Works</h2>
        <p className="text-slate-600 mt-5">Upload Resume • Analyze Skills • Verify & Share</p>
      </section>

      <section id="about" className="px-6 md:px-16 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Your Skills Deserve to Be Proven.</h2>
        <p className="max-w-2xl mx-auto text-slate-600 mt-5">
          Skill Proof helps students understand their abilities and build trust with employers.
        </p>
        <Link to="/signup" className="inline-block mt-8 bg-violet-700 text-white px-8 py-3 rounded-xl font-semibold">
          Get Started Today
        </Link>
      </section>

      <footer className="bg-slate-950 text-white px-6 md:px-16 py-10">
        <h2 className="text-2xl font-bold text-violet-400">SkillProof.</h2>
        <p className="text-slate-400 mt-3">Analyze • Verify • Prove</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-analysis" element={<ResumeAnalysis />} />
        <Route path="/skill-verification" element={<SkillVerification />} />
        <Route path="/profile" element={<PublicProfile />} />
        <Route path="/roadmap" element={<LearningRoadmap />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
