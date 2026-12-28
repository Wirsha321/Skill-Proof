
import { useState } from 'react'
import {
  ShieldCheck,
  Clock,
  CheckCircle,
  CircleHelp,
  Award,
  XCircle,
  RotateCcw,
} from 'lucide-react'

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

const PASSING_SCORE = 80

export default function SkillVerification() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length

  const percentage = Math.round((score / questions.length) * 100)
  const isVerified = percentage >= PASSING_SCORE

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert('Please answer all questions first.')
      return
    }

    const result = {
      skill: 'Frontend Development',
      score,
      totalQuestions: questions.length,
      percentage,
      isVerified,
      date: new Date().toISOString(),
    }

    localStorage.setItem(
      'skillProofVerification',
      JSON.stringify(result)
    )

    setSubmitted(true)
  }

  const restartQuiz = () => {
    setAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">

        <p className="text-[#172554] font-bold mb-2">
          SKILL PROOF
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Skill Verification
        </h1>

        <p className="text-slate-500 mt-2">
          Test your knowledge and prove your skills.
        </p>

        {/* Quiz Information */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 mt-7 flex flex-wrap gap-5 justify-between">

          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#172554]" size={25} />

            <div>
              <p className="font-semibold text-slate-800">
                Frontend Development
              </p>

              <p className="text-sm text-slate-500">
                Beginner Level
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <Clock size={19} />

            <span className="text-sm">
              {questions.length} Questions
            </span>
          </div>

        </div>

        {!submitted ? (

          <div className="space-y-5 mt-6">

            {questions.map((q, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6"
              >

                <div className="flex gap-3 mb-5">

                  <span className="bg-blue-50 text-[#172554] font-bold rounded-lg px-3 py-1 h-fit">
                    {index + 1}
                  </span>

                  <h2 className="font-semibold text-slate-800">
                    {q.question}
                  </h2>

                </div>

                <div className="space-y-3">

                  {q.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`flex items-center gap-3 border rounded-xl p-3 cursor-pointer transition ${
                        answers[index] === optionIndex
                          ? 'border-[#172554] bg-blue-50'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >

                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() =>
                          setAnswers({
                            ...answers,
                            [index]: optionIndex,
                          })
                        }
                        className="accent-[#172554]"
                      />

                      <span className="text-slate-700">
                        {option}
                      </span>

                    </label>
                  ))}

                </div>

              </div>
            ))}

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-sm text-[#172554] font-medium">
                Passing Score: {PASSING_SCORE}%
              </p>

              <p className="text-xs text-slate-600 mt-1">
                Score at least 80% to earn your Verified Badge.
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-[#172554] hover:bg-[#1E3A8A] text-white font-semibold py-4 rounded-xl transition"
            >
              Submit Answers
            </button>

          </div>

        ) : (

          /* Quiz Result */
          <div className="bg-white border border-slate-200 rounded-2xl p-8 mt-6 text-center">

            {isVerified ? (
              <>
                <Award
                  size={65}
                  className="text-yellow-500 mx-auto mb-4"
                />

                <h2 className="text-2xl font-bold text-slate-900">
                  Congratulations!
                </h2>

                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full mt-4 font-semibold">
                  <ShieldCheck size={20} />
                  Verified Badge Earned
                </div>
              </>
            ) : (
              <>
                <XCircle
                  size={60}
                  className="text-red-500 mx-auto mb-4"
                />

                <h2 className="text-2xl font-bold text-slate-900">
                  Keep Practicing!
                </h2>

                <p className="text-slate-500 mt-2">
                  You need at least 80% to earn your Verified Badge.
                </p>
              </>
            )}

            <p className="text-slate-500 mt-6">
              Your Score
            </p>

            <p className="text-4xl font-bold text-[#172554] mt-2">
              {score} / {questions.length}
            </p>

            <p className="text-2xl font-bold text-slate-700 mt-2">
              {percentage}%
            </p>

            <div className="mt-6 text-left space-y-3">

              {questions.map((q, index) => {
                const correct = answers[index] === q.answer

                return (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-xl p-4"
                  >
                    <div className="flex items-start gap-2">

                      {correct ? (
                        <CheckCircle
                          className="text-green-600 shrink-0"
                          size={20}
                        />
                      ) : (
                        <XCircle
                          className="text-red-500 shrink-0"
                          size={20}
                        />
                      )}

                      <div>
                        <p className="font-medium text-slate-800">
                          {q.question}
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                          Your answer: {q.options[answers[index]]}
                        </p>

                        {!correct && (
                          <p className="text-sm text-green-700 mt-1">
                            Correct answer: {q.options[q.answer]}
                          </p>
                        )}
                      </div>

                    </div>
                  </div>
                )
              })}

            </div>

            <button
              onClick={restartQuiz}
              className="mt-7 inline-flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] text-white px-7 py-3 rounded-xl"
            >
              <RotateCcw size={18} />
              Try Again
            </button>

          </div>

        )}

        {/* Information */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mt-6 flex gap-3">

          <CircleHelp className="text-[#172554] shrink-0" />

          <p className="text-sm text-[#172554]">
            Answer all questions to see your result. Score at least 80%
            to earn your Frontend Development Verified Badge.
          </p>

        </div>

      </div>
    </div>
  )
}
