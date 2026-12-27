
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
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-[#172554] font-semibold mb-2">SKILL PROOF</p>
          <h1 className="text-3xl font-bold text-slate-900">
            Resume Analysis
          </h1>
          <p className="text-slate-500 mt-2">
            Upload your resume and discover your skill gaps.
          </p>
        </div>

        {/* Upload Section */}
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

          {/* PDF Upload */}
          <label className="border-2 border-dashed border-blue-300 rounded-2xl p-10 flex flex-col items-center cursor-pointer hover:bg-blue-50 transition">
            <Upload size={35} className="text-[#172554] mb-3" />

            <span className="font-semibold text-slate-700">
              Click to upload your PDF
            </span>

            <span className="text-sm text-slate-400 mt-2">
              PDF files only
            </span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFile}
              className="hidden"
            />
          </label>

          {/* Selected File */}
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

              <button onClick={() => setFile(null)}>
                <X className="text-slate-500" />
              </button>
            </div>
          )}

          {/* Target Job Role */}
          <div className="mt-8">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Target Job Role
            </label>

            <select className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-[#172554]">
              <option value="">Select your target role</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>UI/UX Designer</option>
              <option>Data Analyst</option>
              <option>Software Engineer</option>
            </select>
          </div>

          {/* Analyze Button */}
          <button
            onClick={() => alert('Resume analysis will be connected with backend later.')}
            className="w-full mt-6 bg-[#172554] hover:bg-[#1E3A8A] text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Sparkles size={20} />
            Analyze My Resume
          </button>
        </div>

        {/* Features */}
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
      </div>
    </div>
  )
}
