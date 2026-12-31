
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  UserRound,
  MapPin,
  ShieldCheck,
  Award,
  Code,
  Globe,
  Download,
  CheckCircle,
  CircleHelp,
} from 'lucide-react'

export default function PublicProfile() {
  const { slug } = useParams()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch public profile from MongoDB API
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `http://localhost:5000/api/profile/${slug}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load profile')
        }

        setProfile(data.profile)
      } catch (err) {
        setError(err.message || 'Could not load profile')
        setProfile(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchProfile()
    } else {
      setLoading(false)
      setError('Profile link is invalid.')
    }
  }, [slug])

  // Show loading message
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-[#172554]">
          Loading profile...
        </p>
      </div>
    )
  }

  // Show error if profile is not found
  if (error || !profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <CircleHelp size={45} className="text-slate-400 mb-4" />
        <h2 className="text-xl font-bold text-[#172554]">
          Public Profile Not Found
        </h2>
        <p className="text-slate-500 mt-2">
          {error || 'This profile is not available.'}
        </p>
      </div>
    )
  }

  // Data received from MongoDB
  const studentName = profile.name || 'Skill Proof Student'
  const role = profile.role || 'Computer Science Student'

  const skills = (profile.skills || []).map((name) => ({
    name,
    category: 'Technical',
  }))

  const totalSkills = skills.length

  const verifiedBadges = profile.verifiedBadges || []
  const verifiedBadge = verifiedBadges.length > 0

  const achievements = (profile.achievements || []).map((title) => ({
    title,
    description: 'Skill Proof achievement',
    icon: Award,
    color: 'text-[#7C3AED]',
    bg: 'bg-blue-50',
  }))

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
              <UserRound size={48} className="text-[#172554}" />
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
              {verifiedBadges.length}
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
              <CircleHelp size={35} className="text-slate-400 mx-auto mb-3" />
              <p className="font-semibold text-slate-700">
                No Skills Available
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Skills will appear here when they are saved to your profile.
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
              Complete your learning and verification activities to unlock achievements.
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
