
import { useState } from 'react'
import { ShieldCheck, Clock, CheckCircle, CircleHelp, Award } from 'lucide-react'

const questions = [
  {
    question: 'Which HTML tag is used to create a hyperlink?',
    options: ['<link>', '<a>', '<href>', '<url>'],
    answer: 1,
  },
  {
    question: 'Which language is mainly used for styling web pages?',
    options: ['Python', 'Java', 'CSS', 'C++'],
    answer: 2,
  },
  {
    question: 'What does React use to manage changing data in a component?',
    options: ['State', 'Database', 'HTML', 'Server'],
    answer: 0,
  },
]

export default function SkillVerification() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert('Please answer all questions first.')
      return
    }
    setSubmitted(true)
  }

  const restartQuiz = () => {
    setAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-[#f8f7ff] p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-purple-600 font-bold mb-2">SKILL PROOF</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Skill Verification
        </h1>
        <p className="text-gray-500 mt-2">
          Test your knowledge and prove your skills.
        </p>

        <div className="bg-white rounded-2xl p-5 mt-7 flex flex-wrap gap-5 justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-purple-600" size={25} />
            <div>
              <p className="font-semibold text-gray-800">Frontend Development</p>
              <p className="text-sm text-gray-500">Beginner Level</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <Clock size={19} />
            <span className="text-sm">3 Questions</span>
          </div>
        </div>

        {!submitted ? (
          <div className="space-y-5 mt-6">
            {questions.map((q, index) => (
              <div key={index} className="bg-white rounded-2xl p-6">
                <div className="flex gap-3 mb-5">
                  <span className="bg-purple-100 text-purple-700 font-bold rounded-lg px-3 py-1 h-fit">
                    {index + 1}
                  </span>
                  <h2 className="font-semibold text-gray-800">
                    {q.question}
                  </h2>
                </div>

                <div className="space-y-3">
                  {q.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`flex items-center gap-3 border rounded-xl p-3 cursor-pointer ${
                        answers[index] === optionIndex
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() =>
                          setAnswers({ ...answers, [index]: optionIndex })
                        }
                        className="accent-purple-600"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={handleSubmit}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl"
            >
              Submit Answers
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 mt-6 text-center">
            <Award size={55} className="text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">
              Quiz Completed!
            </h2>
            <p className="text-gray-500 mt-2">Your score is</p>
            <p className="text-4xl font-bold text-purple-600 mt-3">
              {score} / {questions.length}
            </p>
            <div className="flex items-center justify-center gap-2 mt-5">
              <CheckCircle className="text-green-600" />
              <span className="text-gray-700">
                {score === questions.length
                  ? 'Excellent work!'
                  : 'Keep practicing!'}
              </span>
            </div>
            <button
              onClick={restartQuiz}
              className="mt-7 bg-purple-600 text-white px-7 py-3 rounded-xl"
            >
              Try Again
            </button>
          </div>
        )}

        <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 mt-6 flex gap-3">
          <CircleHelp className="text-purple-600 shrink-0" />
          <p className="text-sm text-purple-800">
            Answer all questions to see your result. This is a sample frontend
            quiz; verified badges will be connected later.
          </p>
        </div>
      </div>
    </div>
  )
}
