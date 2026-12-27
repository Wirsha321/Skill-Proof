
import {
  UserRound,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  Code,
  Globe,
  Users,
  Download,
  CheckCircle,
} from 'lucide-react'

const skills = [
  { name: 'HTML', category: 'Technical', verified: true },
  { name: 'CSS', category: 'Technical', verified: true },
  { name: 'JavaScript', category: 'Technical', verified: false },
  { name: 'React', category: 'Technical', verified: false },
  { name: 'Communication', category: 'Soft Skill', verified: true },
  { name: 'Teamwork', category: 'Soft Skill', verified: true },
]

export default function PublicProfile() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className="text-[#7C3AED] font-bold">SKILL PROOF</p>
            <h1 className="text-3xl font-bold text-[#172554] mt-2">
              Public Student Profile
            </h1>
            <p className="text-slate-500 mt-2">
              Your skills, achievements and verified abilities.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-[#172554] text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-[#1E3A8A] transition"
          >
            <Download size={18} />
            Download Profile
          </button>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
              <UserRound size={48} className="text-[#172554]" />
            </div>

            <div className="text-center md:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h2 className="text-2xl font-bold text-[#172554]">
                  Student Name
                </h2>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck size={14} />
                  Verified Profile
                </span>
              </div>

              <p className="text-slate-500 mt-2">Computer Science Student</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Mail size={16} /> student@example.com
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} /> Pakistan
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <Code className="text-[#172554] mb-3" size={26} />
            <p className="text-3xl font-bold text-[#172554]">6</p>
            <p className="text-sm text-slate-500 mt-1">Total Skills</p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <ShieldCheck className="text-green-600 mb-3" size={26} />
            <p className="text-3xl font-bold text-[#172554]">4</p>
            <p className="text-sm text-slate-500 mt-1">Verified Skills</p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <Award className="text-[#7C3AED] mb-3" size={26} />
            <p className="text-3xl font-bold text-[#172554]">2</p>
            <p className="text-sm text-slate-500 mt-1">Achievements</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-7 mt-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#172554] mb-5">
            My Skills
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="border border-slate-100 rounded-xl p-4 flex justify-between items-center gap-3"
              >
                <div>
                  <p className="font-semibold text-[#172554]">{skill.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{skill.category}</p>
                </div>

                {skill.verified ? (
                  <span className="text-green-600 text-xs font-semibold flex items-center gap-1">
                    <CheckCircle size={16} /> Verified
                  </span>
                ) : (
                  <span className="text-orange-500 text-xs font-semibold">
                    Not Verified
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-7 mt-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#172554] mb-5">
            Achievements
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-5 flex items-center gap-4">
              <Award className="text-[#7C3AED]" size={35} />
              <div>
                <p className="font-bold text-[#172554]">Skill Explorer</p>
                <p className="text-sm text-slate-500">First skills added</p>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-5 flex items-center gap-4">
              <Users className="text-green-600" size={35} />
              <div>
                <p className="font-bold text-[#172554]">Team Player</p>
                <p className="text-sm text-slate-500">Soft skill verified</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-slate-400 mt-8 flex items-center justify-center gap-2">
          <Globe size={16} />
          Skill Proof - Analyze • Verify • Prove
        </div>

      </div>
    </div>
  )
}
