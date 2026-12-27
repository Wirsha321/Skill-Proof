
import {
  LayoutDashboard,
  FileText,
  Target,
  Award,
  BookOpen,
  Settings,
  Bell,
  Search,
  TrendingUp,
  CheckCircle,
  ArrowUpRight,
  Menu,
} from 'lucide-react'
import { useState } from 'react'

const stats = [
  { title: 'Total Skills', value: '24', detail: '+4 this month', icon: Target },
  { title: 'Verified Skills', value: '12', detail: '50% verified', icon: Award },
  { title: 'Match Score', value: '78%', detail: '+8% this month', icon: TrendingUp },
  { title: 'Tests Completed', value: '8', detail: '2 pending tests', icon: CheckCircle },
]

const activities = [
  { title: 'React.js Assessment', detail: 'Skill successfully verified', date: 'Today', status: 'Passed' },
  { title: 'Resume Analysis', detail: 'Your resume was analyzed', date: 'Yesterday', status: 'Completed' },
  { title: 'JavaScript Assessment', detail: 'Verification test pending', date: '2 days ago', status: 'Pending' },
]

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex-col p-6 transition-transform lg:static lg:flex lg:translate-x-0 ${menuOpen ? 'flex translate-x-0' : 'hidden -translate-x-full'}`}>
        <a href="/" className="text-2xl font-bold text-[#172554] mb-12">
          Skill<span className="text-violet-500">Proof.</span>
        </a>

        <p className="text-xs text-slate-400 font-semibold mb-4">MAIN MENU</p>

        <button
          className="lg:hidden self-end mb-4 text-slate-500"
          onClick={() => setMenuOpen(false)}
        >
          Close ✕
        </button>

        <nav className="space-y-2">
          <a href="/dashboard" className="flex items-center gap-3 bg-blue-50 text-[#172554] p-3 rounded-xl font-semibold">
            <LayoutDashboard size={20} /> Dashboard
          </a>

          <a href="/resume-analysis" className="flex items-center gap-3 text-slate-600 p-3 rounded-xl hover:bg-blue-50 hover:text-[#172554]">
            <FileText size={20} /> Resume Analysis
          </a>

          <a href="/profile" className="flex items-center gap-3 text-slate-600 p-3 rounded-xl hover:bg-blue-50 hover:text-[#172554]">
            <Target size={20} /> My Skills
          </a>

          <a href="/skill-verification" className="flex items-center gap-3 text-slate-600 p-3 rounded-xl hover:bg-blue-50 hover:text-[#172554]">
            <Award size={20} /> Verification
          </a>

          <a href="/roadmap" className="flex items-center gap-3 text-slate-600 p-3 rounded-xl hover:bg-blue-50 hover:text-[#172554]">
            <BookOpen size={20} /> Learning Roadmap
          </a>
        </nav>

        <div className="mt-auto">
          <a href="/settings" className="flex items-center gap-3 text-slate-600 p-3 rounded-xl hover:bg-blue-50 hover:text-[#172554]">
            <Settings size={20} /> Settings
          </a>

          <div className="border-t border-slate-200 mt-5 pt-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-[#172554] flex items-center justify-center font-bold">
              W
            </div>
            <div>
              <p className="font-semibold text-sm">Wirsha</p>
              <p className="text-xs text-slate-400">Free Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Menu
                className="lg:hidden text-slate-600 cursor-pointer"
                onClick={() => setMenuOpen(!menuOpen)}
              />
              <h1 className="text-xl md:text-2xl font-bold text-[#172554]">
                Dashboard
              </h1>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Welcome back! Here's your skill progress.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-slate-400 hover:text-[#172554]">
              <Search size={21} />
            </button>

            <button className="relative text-slate-500">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="w-10 h-10 rounded-full bg-blue-100 text-[#172554] flex items-center justify-center font-bold">
              W
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 max-w-7xl mx-auto">

          {/* Welcome */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Hello, Wirsha! 👋
            </h2>
            <p className="text-slate-500 mt-2">
              Keep learning, keep growing and prove your skills.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {stats.map((item) => {
              const Icon = item.icon

              return (
                <div key={item.title} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 bg-blue-50 text-[#172554] rounded-xl flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight size={19} className="text-slate-400" />
                  </div>

                  <p className="text-slate-500 text-sm mt-5">{item.title}</p>
                  <h3 className="text-3xl font-bold mt-1 text-slate-900">{item.value}</h3>
                  <p className="text-xs text-emerald-600 mt-2">{item.detail}</p>
                </div>
              )
            })}
          </div>

          {/* Progress and Profile */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">

            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Skill Match Progress
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Your overall career readiness
                  </p>
                </div>
                <span className="text-[#172554] font-bold text-xl">78%</span>
              </div>

              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[78%] bg-[#172554] rounded-full"></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                {[
                  ['Technical', '85%'],
                  ['Soft Skills', '70%'],
                  ['Languages', '90%'],
                  ['Tools', '65%'],
                ].map(([name, value]) => (
                  <div key={name} className="bg-blue-50 rounded-xl p-4">
                    <p className="text-xs text-slate-500">{name}</p>
                    <p className="text-xl font-bold text-[#172554] mt-2">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gradient-to-br from-[#172554] to-[#1E3A8A] text-white rounded-2xl p-6">
              <Award size={35} className="text-violet-200 mb-5" />
              <h3 className="text-xl font-bold">Your Achievements</h3>
              <p className="text-blue-100 text-sm mt-2">
                Keep verifying your skills to earn more badges.
              </p>

              <div className="flex gap-3 mt-7">
                <div className="bg-white/15 rounded-xl p-3 text-center flex-1">
                  <Award className="mx-auto mb-2" />
                  <p className="text-xs">React</p>
                  <p className="text-xs text-blue-200">Verified</p>
                </div>

                <div className="bg-white/15 rounded-xl p-3 text-center flex-1">
                  <Award className="mx-auto mb-2" />
                  <p className="text-xs">HTML</p>
                  <p className="text-xs text-blue-200">Verified</p>
                </div>
              </div>

              <button className="w-full mt-6 bg-white text-[#172554] py-3 rounded-xl font-semibold hover:bg-blue-50">
                View All Badges
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-bold text-lg text-slate-900">
                  Recent Activity
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Your latest updates
                </p>
              </div>
              <button className="text-[#172554] text-sm font-semibold">
                View All
              </button>
            </div>

            <div className="space-y-5">
              {activities.map((activity) => (
                <div key={activity.title} className="flex items-center justify-between gap-3 border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 shrink-0 bg-blue-50 text-[#172554] rounded-xl flex items-center justify-center">
                      <CheckCircle size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-sm">{activity.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{activity.detail}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-xs font-semibold ${activity.status === 'Passed' ? 'text-emerald-600' : activity.status === 'Pending' ? 'text-amber-600' : 'text-[#172554]'}`}>
                      {activity.status}
                    </span>
                    <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Action */}
          <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-bold text-lg text-[#172554]">
                Ready to verify another skill?
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Take an assessment and grow your verified profile.
              </p>
            </div>

            <a
              href="/skill-verification"
              className="bg-[#172554] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1E3A8A]"
            >
              Start Verification →
            </a>
          </div>

        </div>
      </main>
    </div>
  )
}

export default Dashboard
