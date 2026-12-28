
import { useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import {
  Upload,
  FileText,
  CheckCircle,
  Sparkles,
  Target,
  X,
  Loader2,
} from 'lucide-react'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const roleSkills = {
  'Frontend Developer': [
    'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS',
    'Git', 'Responsive Design',
  ],
  'Backend Developer': [
    'Node.js', 'Express', 'MongoDB', 'SQL', 'REST API',
    'JavaScript', 'Git',
  ],
  'Full Stack Developer': [
    'HTML', 'CSS', 'JavaScript', 'React', 'Node.js',
    'Express', 'MongoDB', 'Git',
  ],
  'UI/UX Designer': [
    'Figma', 'Wireframing', 'Prototyping', 'UI Design',
    'UX Design', 'Adobe Photoshop',
  ],
  'Data Analyst': [
    'Python', 'SQL', 'Excel', 'Power BI', 'Tableau',
    'Statistics', 'Data Visualization',
  ],
  'Software Engineer': [
    'Java', 'Python', 'C++', 'Data Structures',
    'Algorithms', 'OOP', 'Git', 'SQL',
  ],
}

export default function ResumeAnalysis() {
  const [file, setFile] = useState(null)
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleFile = (e) => {
    const selectedFile = e.target.files[0]

    setError('')
    setResult(null)

    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      setError('Please upload a PDF file.')
      setFile(null)
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Please upload a PDF smaller than 5 MB.')
      setFile(null)
      return
    }

    setFile(selectedFile)
  }

  const analyzeResume = async () => {
    if (!file) {
      setError('Please upload your resume first.')
      return
    }

    if (!role) {
      setError('Please select your target job role.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await file.arrayBuffer()

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(data),
      }).promise

      let resumeText = ''

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber)
        const content = await page.getTextContent()

        resumeText += content.items
          .map((item) => item.str)
          .join(' ') + ' '
      }

      if (!resumeText.trim()) {
        throw new Error(
          'No readable text found. Please upload a text-based PDF resume.'
        )
      }

      const normalizedText = resumeText.toLowerCase()
      const requiredSkills = roleSkills[role]

      const matchedSkills = requiredSkills.filter((skill) =>
        normalizedText.includes(skill.toLowerCase())
      )

      const missingSkills = requiredSkills.filter((skill) =>
        !normalizedText.includes(skill.toLowerCase())
      )

      const score = Math.round(
        (matchedSkills.length / requiredSkills.length) * 100
      )

      setResult({
        score,
        matchedSkills,
        missingSkills,
        totalSkills: requiredSkills.length,
      })
    } catch (err) {
      setError(
        err.message || 'Unable to analyze this PDF. Please try another file.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <p className="text-[#172554] font-semibold mb-2">
            SKILL PROOF
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Resume Analysis
          </h1>
          <p className="text-slate-500 mt-2">
            Upload your resume and discover your skill gaps.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-10">

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText size={32} className="text-[#172554]" />
            </div>

            <h2 className="text-xl font-bold text-slate-800">
              Upload Your Resume
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Select your resume in PDF format.
            </p>
          </div>

          <label className="border-2 border-dashed border-blue-300 rounded-2xl p-10 flex flex-col items-center cursor-pointer hover:bg-blue-50 transition">
            <Upload size={35} className="text-[#172554] mb-3" />

            <span className="font-semibold text-slate-700">
              Click to upload your PDF
            </span>

            <span className="text-sm text-slate-400 mt-2">
              PDF files only (maximum 5 MB)
            </span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFile}
              className="hidden"
            />
          </label>

          {file && (
            <div className="mt-5 bg-blue-50 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" />

                <div>
                  <p className="font-semibold text-slate-800">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    PDF selected
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setFile(null)
                  setResult(null)
                  setError('')
                }}
                type="button"
              >
                <X className="text-slate-500" />
              </button>
            </div>
          )}

          <div className="mt-8">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Target Job Role
            </label>

            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value)
                setResult(null)
                setError('')
              }}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-[#172554]"
            >
              <option value="">Select your target role</option>
              {Object.keys(roleSkills).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}

          <button
            onClick={analyzeResume}
            disabled={loading}
            className="w-full mt-6 bg-[#172554] hover:bg-[#1E3A8A] disabled:opacity-60 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze My Resume
              </>
            )}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <Target className="text-[#172554] mb-3" size={26} />
            <h3 className="font-bold text-slate-800">
              Skill Match Score
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Discover how well your skills match your target job.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <Sparkles className="text-[#172554] mb-3" size={26} />
            <h3 className="font-bold text-slate-800">
              Missing Skills
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Identify skills you need to improve.
            </p>
          </div>
        </div>

        {result && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Analysis Results
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Target role: {role}
            </p>

            <div className="mt-6">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-slate-700">
                  Skill Match Score
                </span>
                <span className="font-bold text-[#172554]">
                  {result.score}%
                </span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-3">
                <div
                  className="bg-[#172554] h-3 rounded-full transition-all"
                  style={{ width: `${result.score}%` }}
                />
              </div>

              <p className="text-xs text-slate-500 mt-2">
                {result.matchedSkills.length} out of {result.totalSkills} required skills found.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="font-bold text-green-700 mb-3">
                  Matched Skills ({result.matchedSkills.length})
                </h3>

                {result.matchedSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.matchedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No matching skills found.
                  </p>
                )}
              </div>

              <div>
                <h3 className="font-bold text-red-700 mb-3">
                  Missing Skills ({result.missingSkills.length})
                </h3>

                {result.missingSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-red-50 text-red-700 px-3 py-2 rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-green-600">
                    Excellent! All required skills were found.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
