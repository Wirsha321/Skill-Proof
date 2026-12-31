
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
  AlertCircle,
  Search,
} from 'lucide-react'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const roleSkills = {
  'Frontend Developer': [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Git',
    'Responsive Design',
  ],

  'Backend Developer': [
    'Node.js',
    'Express',
    'MongoDB',
    'SQL',
    'REST API',
    'JavaScript',
    'Git',
  ],

  'Full Stack Developer': [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'Git',
  ],

  'UI/UX Designer': [
    'Figma',
    'Wireframing',
    'Prototyping',
    'UI Design',
    'UX Design',
    'Adobe Photoshop',
  ],

  'Data Analyst': [
    'Python',
    'SQL',
    'Excel',
    'Power BI',
    'Tableau',
    'Statistics',
    'Data Visualization',
  ],

  'Software Engineer': [
    'Java',
    'Python',
    'C++',
    'Data Structures',
    'Algorithms',
    'OOP',
    'Git',
    'SQL',
  ],
}

function ResumeAnalysis() {
  const [file, setFile] = useState(null)
  const [role, setRole] = useState('Frontend Developer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [saveMessage, setSaveMessage] = useState('')

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]

    setError('')
    setSaveMessage('')
    setResult(null)

    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      setError('Please upload a PDF file only.')
      setFile(null)
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB.')
      setFile(null)
      return
    }

    setFile(selectedFile)
  }

  const extractPDFText = async (selectedFile) => {
    const arrayBuffer = await selectedFile.arrayBuffer()

    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise

    let extractedText = ''

    for (
      let pageNumber = 1;
      pageNumber <= pdf.numPages;
      pageNumber++
    ) {
      const page = await pdf.getPage(pageNumber)
      const textContent = await page.getTextContent()

      const pageText = textContent.items
        .map((item) => item.str)
        .join(' ')

      extractedText += pageText + ' '
    }

    return extractedText
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload your resume first.')
      return
    }

    setLoading(true)
    setError('')
    setSaveMessage('')
    setResult(null)

    try {
      const resumeText = await extractPDFText(file)
      const normalizedText = resumeText.toLowerCase()

      const requiredSkills = roleSkills[role]

      const matchedSkills = requiredSkills.filter((skill) =>
        normalizedText.includes(skill.toLowerCase())
      )

      const missingSkills = requiredSkills.filter(
        (skill) => !normalizedText.includes(skill.toLowerCase())
      )

      const score = Math.round(
        (matchedSkills.length / requiredSkills.length) * 100
      )

      const analysisData = {
        role,
        score,
        matchedSkills,
        missingSkills,
        totalSkills: requiredSkills.length,
      }

      // Save analysis locally for Learning Roadmap
      setResult(analysisData)

      localStorage.setItem(
        'skillProofAnalysis',
        JSON.stringify(analysisData)
      )

      // Get JWT token
      const token = localStorage.getItem('token')

      if (!token) {
        setSaveMessage(
          'Analysis completed locally. Please login again to save it to your account.'
        )
        return
      }

      // Save analysis to MongoDB
      const response = await fetch(
        'http://localhost:5000/api/profile/analysis',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            targetRole: role,
            matchScore: score,
            matchedSkills,
            missingSkills,
            totalSkills: requiredSkills.length,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Could not save analysis.'
        )
      }

      setSaveMessage(
        'Analysis successfully saved to your account!'
      )
    } catch (err) {
      console.error('Resume analysis error:', err)

      setSaveMessage(
        'Analysis is available locally, but could not be saved to MongoDB. ' +
        err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const removeFile = () => {
    setFile(null)
    setResult(null)
    setError('')
    setSaveMessage('')
    localStorage.removeItem('skillProofAnalysis')
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-blue-700">
            <Sparkles size={20} />
            <span className="text-sm font-semibold">
              AI-POWERED SKILL ANALYSIS
            </span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Resume Analysis
          </h1>

          <p className="mt-2 text-slate-600">
            Upload your resume and discover how well your skills match
            your target career.
          </p>
        </div>

        {/* Upload and Role Selection */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Upload Resume */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <FileText size={24} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Upload Resume
                </h2>
                <p className="text-sm text-slate-500">
                  PDF format only, maximum 5MB
                </p>
              </div>
            </div>

            {!file ? (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50">
                <Upload size={34} className="mb-3 text-blue-600" />

                <span className="font-semibold text-slate-800">
                  Click to upload your resume
                </span>

                <span className="mt-1 text-sm text-slate-500">
                  Select a PDF file from your device
                </span>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="shrink-0 text-green-700" />

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800">
                      {file.name}
                    </p>

                    <p className="text-sm text-slate-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  onClick={removeFile}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-100"
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Target Role */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <Target size={24} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Target Job Role
                </h2>
                <p className="text-sm text-slate-500">
                  Select your desired career
                </p>
              </div>
            </div>

            <label
              htmlFor="targetRole"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Choose a role
            </label>

            <select
              id="targetRole"
              value={role}
              onChange={(e) => {
                setRole(e.target.value)
                setResult(null)
                setSaveMessage('')
              }}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              {Object.keys(roleSkills).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">
                Skills required for this role
              </p>

              <p className="mt-1 text-sm text-blue-700">
                {roleSkills[role].length} skills will be checked
                against your resume.
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Analyzing Resume...
            </>
          ) : (
            <>
              <Search size={20} />
              Analyze My Resume
            </>
          )}
        </button>

        {/* Save Status */}
        {saveMessage && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
            {saveMessage}
          </div>
        )}

        {/* Analysis Results */}
        {result && (
          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600" size={24} />
              <h2 className="text-2xl font-bold text-slate-900">
                Analysis Results
              </h2>
            </div>

            {/* Match Score */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center justify-center py-4">
                <div className="mb-3 flex h-36 w-36 items-center justify-center rounded-full border-8 border-blue-600 bg-blue-50">
                  <span className="text-4xl font-bold text-blue-800">
                    {result.score}%
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  Your Match Score
                </h3>

                <p className="mt-1 text-center text-sm text-slate-500">
                  Resume match for {result.role}
                </p>

                <p className="mt-3 text-sm font-medium text-slate-700">
                  {result.matchedSkills.length} out of {result.totalSkills}{' '}
                  required skills found
                </p>
              </div>
            </div>

            {/* Matched and Missing Skills */}
            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={22} />
                  <h3 className="text-lg font-bold text-slate-900">
                    Matched Skills
                  </h3>
                </div>

                {result.matchedSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.matchedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-green-100 px-3 py-2 text-sm font-medium text-green-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No matching skills found.
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <Target className="text-orange-600" size={22} />
                  <h3 className="text-lg font-bold text-slate-900">
                    Missing Skills
                  </h3>
                </div>

                {result.missingSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-orange-100 px-3 py-2 text-sm font-medium text-orange-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-green-700">
                    Great! All required skills were found.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-1 shrink-0 text-blue-700" />

                <div>
                  <h3 className="font-bold text-blue-900">
                    Your Next Step
                  </h3>

                  <p className="mt-1 text-sm text-blue-800">
                    Focus on learning your missing skills. Your analysis
                    has been saved locally and, when authenticated,
                    to your account for your personalized learning roadmap.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeAnalysis
