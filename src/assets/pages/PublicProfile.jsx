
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
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react'

export default function PublicProfile() {
  const { slug } = useParams()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'http://localhost:5000/api/profile/' + encodeURIComponent(slug)
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load profile')
        }

        if (!data.profile) {
          throw new Error('Profile data not found')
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-[#172554]">
          Loading profile...
        </p>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <CircleHelp size={45} className="text-slate-400 mb-4" />
        <h2 className="text-xl font-bold text-[#172554]">
          Public Profile Not Found
        </h2>
        <p className="text-slate-500 mt-2 text-center">
          {error || 'This profile is not available.'}
        </p>
      </div>
    )
  }

  const studentName = profile.name || 'Skill Proof Student'
  const role = profile.role || 'Computer Science Student'

  const skills = (profile.skills || []).map((name) => ({
    name,
    category: 'Technical',
  }))

  const verifiedBadges = profile.verifiedBadges || []

  const achievements = (profile.achievements || []).map((title) => ({
    title,
    description: 'Skill Proof achievement',
  }))

  const analysis = profile.resumeAnalysis
  const hasAnalysis = Boolean(analysis?.analyzedAt)

  const matchScore = Math.min(
    100,
    Math.max(0, Number(analysis?.matchScore) || 0)
  )

  const matchedSkills = analysis?.matchedSkills || []
  const missingSkills = analysis?.missingSkills || []

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className="text-[#172554] font-bold">SKILL PROOF</p>
            <h1 className="text-3xl font-bold text-[#172554] mt-2">
              Public Student Profile
            </h1>
            <p className="text-slate-500 mt-2">
              Your skills, achievements and verified abilities.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-[#172554] text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-[#1E3A8A] transition print:hidden"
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

                {verifiedBadges.length > 0 && (
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={14} />
                    Verified Profile
                  </span>
                )}
              </div>

              <p className="text-slate-500 mt-2">{role}</p>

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
              {skills.length}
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

        {/* Resume Analysis */}
        <div className="bg-white border border-slate-100 rounded-2xl p-7 mt-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Target size={26} className="text-[#172554]" />
            <div>
              <h2 className="text-xl font-bold text-[#172554]">
                Resume Analysis
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your career skill match results
              </p>
            </div>
          </div>

          {hasAnalysis ? (
            <>
              <div className="bg-blue-50 rounded-2xl p-6 text-center">
                <p className="text-sm font-semibold text-slate-600">
                  Your Match Score
                </p>

                <p className="text-5xl font-extrabold text-[#172554] mt-3">
                  {matchScore}%
                </p>

                <div className="w-full max-w-md mx-auto bg-slate-200 rounded-full h-3 mt-5 overflow-hidden">
                  <div
                    className="bg-[#172554] h-3 rounded-full transition-all"
                    style={{ width: `${matchScore}%` }}
                  />
                </div>

                <p className="text-sm text-slate-600 mt-4">
                  Resume match for {analysis.targetRole || role}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-5">
                <div className="border border-slate-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={20} className="text-green-600" />
                    <h3 className="font-bold text-[#172554]">
                      Matched Skills ({matchedSkills.length})
                    </h3>
                  </div>

                  {matchedSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No matched skills available.
                    </p>
                  )}
                </div>

                <div className="border border-slate-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <XCircle size={20} className="text-red-500" />
                    <h3 className="font-bold text-[#172554]">
                      Missing Skills ({missingSkills.length})
                    </h3>
                  </div>

                  {missingSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-green-600">
                      Great! All required skills were found.
                    </p>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-500 mt-5 flex items-center gap-2">
                <TrendingUp size={17} />
                Target Role: {analysis.targetRole || role}
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500 mt-3">
              No resume analysis has been saved yet.
            </p>
          )}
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
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="bg-blue-50 rounded-xl p-5 flex items-center gap-4"
                >
                  <Award className="text-[#7C3AED]" size={35} />
                  <div>
                    <p className="font-bold text-[#172554]">
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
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
