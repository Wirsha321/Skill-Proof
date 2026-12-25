
import { useState } from 'react'
import { Upload, FileText, CheckCircle, Sparkles, Target, X } from 'lucide-react'

export default function ResumeAnalysis() {
  const [file, setFile] = useState(null)

  const handleFile = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile)
    } else {
      alert('Please upload a PDF file.')
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f7ff] p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="text-purple-600 font-semibold mb-2">SKILL PROOF</p>
          <h1 className="text-3xl font-bold text-gray-900">
            Resume Analysis
          </h1>
          <p className="text-gray-500 mt-2">
            Upload your resume and discover your skill gaps.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText size={32} className="text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              Upload Your Resume
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Select your resume in PDF format.
            </p>
          </div>

          <label className="border-2 border-dashed border-purple-300 rounded-2xl p-10 flex flex-col items-center cursor-pointer hover:bg-purple-50 transition">
            <Upload size={35} className="text-purple-600 mb-3" />
            <span className="font-semibold text-gray-700">
              Click to upload your PDF
            </span>
            <span className="text-sm text-gray-400 mt-2">
              PDF files only
            </span>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFile}
              className="hidden"
            />
          </label>

          {file && (
            <div className="mt-5 bg-purple-50 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" />
                <div>
                  <p className="font-semibold text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-500">PDF selected</p>
                </div>
              </div>
              <button onClick={() => setFile(null)}>
                <X className="text-gray-500" />
              </button>
            </div>
          )}

          <div className="mt-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Target Job Role
            </label>
            <select className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-400">
              <option value="">Select your target role</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>UI/UX Designer</option>
              <option>Data Analyst</option>
              <option>Software Engineer</option>
            </select>
          </div>

          <button
            onClick={() => alert('Resume analysis will be connected with backend later.')}
            className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <Sparkles size={20} />
            Analyze My Resume
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <div className="bg-white rounded-2xl p-6">
            <Target className="text-purple-600 mb-3" size={26} />
            <h3 className="font-bold text-gray-800">Skill Match Score</h3>
            <p className="text-sm text-gray-500 mt-2">
              Discover how well your skills match your target job.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <Sparkles className="text-purple-600 mb-3" size={26} />
            <h3 className="font-bold text-gray-800">Missing Skills</h3>
            <p className="text-sm text-gray-500 mt-2">
              Identify skills you need to improve.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
