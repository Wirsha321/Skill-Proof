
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
    <div className="min-h-screen bg-[#f8f7ff] p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className="text-purple-600 font-bold">SKILL PROOF</p>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">
              Public Student Profile
            </h1>
            <p className="text-gray-500 mt-2">
              Your skills, achievements and verified abilities.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-purple-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-purple-700"
          >
            <Download size={18} />
            Download Profile
          </button>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center">
              <UserRound size={48} className="text-purple-600" />
            </div>

            <div className="text-center md:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  Student Name
                </h2>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck size={14} />
                  Verified Profile
                </span>
              </div>

              <p className="text-gray-500 mt-2">Computer Science Student</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-gray-500">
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
          <div className="bg-white rounded-2xl p-6">
            <Code className="text-purple-600 mb-3" size={26} />
            <p className="text-3xl font-bold text-gray-900">6</p>
            <p className="text-sm text-gray-500 mt-1">Total Skills</p>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <ShieldCheck className="text-green-600 mb-3" size={26} />
            <p className="text-3xl font-bold text-gray-900">4</p>
            <p className="text-sm text-gray-500 mt-1">Verified Skills</p>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <Award className="text-yellow-500 mb-3" size={26} />
            <p className="text-3xl font-bold text-gray-900">2</p>
            <p className="text-sm text-gray-500 mt-1">Achievements</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-7 mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            My Skills
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="border border-gray-100 rounded-xl p-4 flex justify-between items-center gap-3"
              >
                <div>
                  <p className="font-semibold text-gray-800">{skill.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{skill.category}</p>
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

        <div className="bg-white rounded-2xl p-7 mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Achievements
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-purple-50 rounded-xl p-5 flex items-center gap-4">
              <Award className="text-purple-600" size={35} />
              <div>
                <p className="font-bold text-gray-800">Skill Explorer</p>
                <p className="text-sm text-gray-500">First skills added</p>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-5 flex items-center gap-4">
              <Users className="text-green-600" size={35} />
              <div>
                <p className="font-bold text-gray-800">Team Player</p>
                <p className="text-sm text-gray-500">Soft skill verified</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-400 mt-8 flex items-center justify-center gap-2">
          <Globe size={16} />
          Skill Proof - Analyze • Verify • Prove
        </div>

      </div>
    </div>
  )
}
