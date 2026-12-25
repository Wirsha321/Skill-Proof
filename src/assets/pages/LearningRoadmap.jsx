
import { useState } from 'react'
import {
  BookOpen,
  CheckCircle,
  Circle,
  Clock,
  ExternalLink,
  Target,
  Trophy,
} from 'lucide-react'

const initialSteps = [
  {
    title: 'HTML Fundamentals',
    level: 'Beginner',
    duration: '3 days',
    description: 'Learn HTML tags, headings, links, images and forms.',
    resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
  },
  {
    title: 'CSS Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Understand colors, layouts, Flexbox and responsive design.',
    resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics',
  },
  {
    title: 'JavaScript Basics',
    level: 'Intermediate',
    duration: '7 days',
    description: 'Practice variables, functions, arrays and conditions.',
    resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
  },
  {
    title: 'React Fundamentals',
    level: 'Intermediate',
    duration: '7 days',
    description: 'Learn components, props, state and React hooks.',
    resource: 'https://react.dev/learn',
  },
]

export default function LearningRoadmap() {
  const [completed, setCompleted] = useState([])

  const toggleStep = (index) => {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    )
  }

  const progress = Math.round(
    (completed.length / initialSteps.length) * 100
  )

  return (
    <div className="min-h-screen bg-[#f8f7ff] p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <p className="text-purple-600 font-bold mb-2">SKILL PROOF</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Learning Roadmap
        </h1>
        <p className="text-gray-500 mt-2">
          Follow your personalized learning path and improve your skills.
        </p>

        <div className="bg-white rounded-2xl p-6 mt-7 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="font-bold text-gray-800">Your Progress</h2>
              <p className="text-sm text-gray-500 mt-1">
                {completed.length} of {initialSteps.length} steps completed
              </p>
            </div>
            <span className="text-2xl font-bold text-purple-600">
              {progress}%
            </span>
          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-600 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-8 mb-5">
          <Target className="text-purple-600" size={25} />
          <h2 className="text-xl font-bold text-gray-900">
            Frontend Developer Path
          </h2>
        </div>

        <div className="space-y-5">
          {initialSteps.map((step, index) => {
            const isCompleted = completed.includes(index)

            return (
              <div
                key={step.title}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => toggleStep(index)}
                      className="shrink-0 mt-1"
                      aria-label="Toggle completion"
                    >
                      {isCompleted ? (
                        <CheckCircle className="text-green-600" size={27} />
                      ) : (
                        <Circle className="text-purple-400" size={27} />
                      )}
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-gray-800">
                          {index + 1}. {step.title}
                        </h3>
                        {isCompleted && (
                          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                            Completed
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {step.description}
                      </p>

                      <div className="flex gap-4 mt-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <BookOpen size={14} /> {step.level}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} /> {step.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={step.resource}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-600 font-semibold text-sm flex items-center gap-2 hover:underline sm:ml-10"
                  >
                    Learn Now <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {progress === 100 && (
          <div className="bg-green-50 rounded-2xl p-6 mt-6 text-center">
            <Trophy className="text-yellow-500 mx-auto mb-3" size={40} />
            <h3 className="font-bold text-green-800 text-xl">
              Congratulations!
            </h3>
            <p className="text-green-700 text-sm mt-2">
              You completed your frontend learning roadmap.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
