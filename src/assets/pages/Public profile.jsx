
import {
  UserRound,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  Code,
  Globe,
  Download,
  CheckCircle,
  CircleHelp,
} from 'lucide-react'

function getStoredData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || null
  } catch {
    return null
  }
}

export default function PublicProfile() {
  const user = getStoredData('user')
  const analysis = getStoredData('skillProofAnalysis')
  const verification = getStoredData('skillProofVerification')

  const studentName = user?.name || 'Skill Proof Student'
  const email = user?.email || 'Email not available'
  const role = analysis?.role || 'Computer Science Student'

  const skills = (analysis?.matchedSkills || []).map((name) => ({
    name,
    category: 'Technical',
  }))

  const totalSkills =
    (analysis?.totalSkills || 0)

  const verifiedBadge = verification?.isVerified === true

  const achievements = [
    {
      title: 'Skill Explorer',
      description: 'Completed resume skill analysis',
      icon: Code,
      color: 'text-[#7C3AED]',
      bg: 'bg-blue-50',
      earned: Boolean(analysis),
    },
    {
      title: 'Verified Developer',
      description: 'Passed the skill verification test',
      icon: ShieldCheck,
      color: 'text-green-600',
      bg: 'bg-green-50',
      earned: verifiedBadge,
    },
    {
      title: 'Learning Journey',
      description: 'Personalized learning roadmap created',
      icon: Award,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      earned: Boolean(analysis),
    },
  ].filter((item) => item.earned)

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className="text-[#7C3AED] font-bold">
              SKILL PROOF
            </p>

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

        {/* Student Information */}
        <div className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

            <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
              <UserRound size={48} className="text-[#172554]" />
            </div>

            <div className="text-center md:text-left flex-1">

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">

                <h2 className="text-2xl font-bold text-[#172554]">
                  {studentName}
                </h2>

                {verifiedBadge && (
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={14} />
                    Verified Profile
                  </span>
                )}

              </div>

              <p className="text-slate-500 mt-2">
                {role}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-slate-500">

                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  {email}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Pakistan
                </span>

              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <Code className="text-[#172554] mb-3" size={26} />

            <p className="text-3xl font-bold text-[#172554]">
              {totalSkills}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Required Skills
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <ShieldCheck className="text-green-600 mb-3" size={26} />

            <p className="text-3xl font-bold text-[#172554]">
              {verifiedBadge ? 1 : 0}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Verified Skill Badges
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <Award className="text-[#7C3AED] mb-3" size={26} />

            <p className="text-3xl font-bold text-[#172554]">
              {achievements.length}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Achievements
            </p>
          </div>

        </div>

        {/* Skills */}
        <div className="bg-white border border-slate-100 rounded-2xl p-7 mt-6 shadow-sm">

          <h2 className="text-xl font-bold text-[#172554] mb-5">
            My Skills
          </h2>

          {skills.length > 0 ? (

            <div className="grid sm:grid-cols-2 gap-4">

              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="border border-slate-100 rounded-xl p-4 flex justify-between items-center gap-3"
                >

                  <div>
                    <p className="font-semibold text-[#172554]">
                      {skill.name}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {skill.category}
                    </p>
                  </div>

                  <span className="text-blue-700 text-xs font-semibold flex items-center gap-1">
                    <CheckCircle size={16} />
                    Resume Matched
                  </span>

                </div>
              ))}

            </div>

          ) : (

            <div className="text-center py-8">
              <CircleHelp
                size={35}
                className="text-slate-400 mx-auto mb-3"
              />

              <p className="font-semibold text-slate-700">
                No Skills Available
              </p>

              <p className="text-sm text-slate-500 mt-2">
                Complete Resume Analysis to display your skills here.
              </p>

            </div>

          )}

        </div>

        {/* Achievements */}
        <div className="bg-white border border-slate-100 rounded-2xl p-7 mt-6 shadow-sm">

          <h2 className="text-xl font-bold text-[#172554] mb-5">
            Achievements
          </h2>

          {achievements.length > 0 ? (

            <div className="grid sm:grid-cols-2 gap-4">

              {achievements.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className={`${item.bg} rounded-xl p-5 flex items-center gap-4`}
                  >
                    <Icon className={item.color} size={35} />

                    <div>
                      <p className="font-bold text-[#172554]">
                        {item.title}
                      </p>

                      <p className="text-sm text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}

            </div>

          ) : (

            <p className="text-slate-500 text-sm">
              Complete your resume analysis and skill verification
              to unlock achievements.
            </p>

          )}

        </div>

        {/* Footer */}
        <div className="text-center text-sm text-slate-400 mt-8 flex items-center justify-center gap-2">
          <Globe size={16} />
          Skill Proof - Analyze • Verify • Prove
        </div>

      </div>
    </div>
  )
}
