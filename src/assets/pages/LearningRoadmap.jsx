
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle,
  Circle,
  Clock,
  ExternalLink,
  Target,
  Trophy,
  Sparkles,
} from 'lucide-react'

const skillResources = {
  HTML: {
    title: 'HTML Fundamentals',
    level: 'Beginner',
    duration: '3 days',
    description: 'Learn HTML tags, headings, links, images and forms.',
    resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
  },
  CSS: {
    title: 'CSS Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn colors, layouts, Flexbox and responsive design.',
    resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics',
  },
  JavaScript: {
    title: 'JavaScript Basics',
    level: 'Beginner',
    duration: '7 days',
    description: 'Practice variables, functions, arrays and conditions.',
    resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
  },
  React: {
    title: 'React Fundamentals',
    level: 'Intermediate',
    duration: '7 days',
    description: 'Learn components, props, state and React hooks.',
    resource: 'https://react.dev/learn',
  },
  'Tailwind CSS': {
    title: 'Learn Tailwind CSS',
    level: 'Beginner',
    duration: '4 days',
    description: 'Learn utility classes and build responsive interfaces.',
    resource: 'https://tailwindcss.com/docs',
  },
  Git: {
    title: 'Git and GitHub',
    level: 'Beginner',
    duration: '3 days',
    description: 'Learn version control, commits, branches and GitHub.',
    resource: 'https://git-scm.com/doc',
  },
  'Responsive Design': {
    title: 'Responsive Web Design',
    level: 'Intermediate',
    duration: '4 days',
    description: 'Learn media queries and responsive layouts.',
    resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
  },
  'Node.js': {
    title: 'Node.js Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn server-side JavaScript and Node.js basics.',
    resource: 'https://nodejs.org/en/learn',
  },
  Express: {
    title: 'Learn Express.js',
    level: 'Beginner',
    duration: '3 days',
    description: 'Build backend routes and REST APIs with Express.',
    resource: 'https://expressjs.com/en/starter/installing.html',
  },
  MongoDB: {
    title: 'MongoDB Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn databases, collections and CRUD operations.',
    resource: 'https://www.mongodb.com/docs/manual/',
  },
  SQL: {
    title: 'SQL Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn queries, tables and database relationships.',
    resource: 'https://www.w3schools.com/sql/',
  },
  'REST API': {
    title: 'REST API Development',
    level: 'Intermediate',
    duration: '4 days',
    description: 'Understand HTTP methods and REST API principles.',
    resource: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
  },
  Python: {
    title: 'Python Programming',
    level: 'Beginner',
    duration: '7 days',
    description: 'Learn Python syntax, variables, loops and functions.',
    resource: 'https://docs.python.org/3/tutorial/',
  },
  Java: {
    title: 'Java Programming',
    level: 'Beginner',
    duration: '7 days',
    description: 'Learn Java basics, classes and object-oriented programming.',
    resource: 'https://dev.java/learn/',
  },
  'C++': {
    title: 'C++ Programming',
    level: 'Beginner',
    duration: '7 days',
    description: 'Learn C++ syntax, functions and object-oriented concepts.',
    resource: 'https://www.learncpp.com/',
  },
  Excel: {
    title: 'Microsoft Excel',
    level: 'Beginner',
    duration: '4 days',
    description: 'Learn formulas, spreadsheets and data analysis.',
    resource: 'https://support.microsoft.com/en-us/excel',
  },
  'Power BI': {
    title: 'Power BI Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn dashboards, reports and data visualization.',
    resource: 'https://learn.microsoft.com/en-us/power-bi/',
  },
  Tableau: {
    title: 'Tableau Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn charts, dashboards and visual analytics.',
    resource: 'https://www.tableau.com/learn/training',
  },
  Statistics: {
    title: 'Statistics Basics',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn averages, probability and basic statistics.',
    resource: 'https://www.khanacademy.org/math/statistics-probability',
  },
  'Data Visualization': {
    title: 'Data Visualization',
    level: 'Intermediate',
    duration: '4 days',
    description: 'Learn how to present data using charts and graphs.',
    resource: 'https://www.tableau.com/learn/articles/data-visualization',
  },
  Figma: {
    title: 'Figma Fundamentals',
    level: 'Beginner',
    duration: '4 days',
    description: 'Learn interface design and Figma tools.',
    resource: 'https://help.figma.com/',
  },
  Wireframing: {
    title: 'Wireframing Basics',
    level: 'Beginner',
    duration: '3 days',
    description: 'Learn how to create website and app wireframes.',
    resource: 'https://www.figma.com/resource-library/what-is-wireframing/',
  },
  Prototyping: {
    title: 'Prototyping Basics',
    level: 'Intermediate',
    duration: '4 days',
    description: 'Learn interactive prototypes and user flows.',
    resource: 'https://help.figma.com/',
  },
  'UI Design': {
    title: 'UI Design Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn visual hierarchy, typography and layouts.',
    resource: 'https://www.interaction-design.org/literature/topics/ui-design',
  },
  'UX Design': {
    title: 'UX Design Fundamentals',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn user research and user experience principles.',
    resource: 'https://www.interaction-design.org/literature/topics/ux-design',
  },
  'Adobe Photoshop': {
    title: 'Adobe Photoshop Basics',
    level: 'Beginner',
    duration: '5 days',
    description: 'Learn image editing and graphic design basics.',
    resource: 'https://helpx.adobe.com/photoshop/tutorials.html',
  },
  'Data Structures': {
    title: 'Data Structures',
    level: 'Intermediate',
    duration: '7 days',
    description: 'Learn arrays, linked lists, stacks and queues.',
    resource: 'https://www.geeksforgeeks.org/data-structures/',
  },
  Algorithms: {
    title: 'Algorithms Fundamentals',
    level: 'Intermediate',
    duration: '7 days',
    description: 'Learn searching, sorting and problem solving.',
    resource: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/',
  },
  OOP: {
    title: 'Object-Oriented Programming',
    level: 'Intermediate',
    duration: '5 days',
    description: 'Learn classes, objects, inheritance and polymorphism.',
    resource: 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/',
  },
}

export default function LearningRoadmap() {
  const [analysis] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('skillProofAnalysis')) 
    } catch {
      return null
    }
  })

  const missingSkills = analysis?.missingSkills || []

  const steps = missingSkills.map((skill) => ({
    skill,
    ...(skillResources[skill] || {
      title: `Learn ${skill}`,
      level: 'Beginner',
      duration: '5 days',
      description: `Improve your knowledge and practical skills in ${skill}.`,
      resource: 'https://www.google.com/search?q=learn+' + encodeURIComponent(skill),
    }),
  }))

  const storageKey = `skillProofRoadmap_${analysis?.role || 'default'}`

  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(
        `skillProofRoadmap_${analysis?.role || 'default'}`
      )) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completed))
  }, [completed, storageKey])

  const toggleStep = (index) => {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    )
  }

  const progress = steps.length
    ? Math.round((completed.length / steps.length) * 100)
    : 0

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        <p className="mb-2 font-bold text-blue-700">
          SKILL PROOF
        </p>

        <h1 className="text-3xl font-bold text-[#172554]">
          Learning Roadmap
        </h1>

        <p className="mt-2 text-slate-500">
          Follow your personalized learning path and improve your skills.
        </p>

        {!analysis ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <Target className="mx-auto mb-4 text-blue-700" size={45} />

            <h2 className="text-xl font-bold text-[#172554]">
              No Resume Analysis Found
            </h2>

            <p className="mt-2 text-slate-500">
              Please analyze your resume first to generate your personalized learning roadmap.
            </p>

            <Link
              to="/resume-analysis"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Analyze My Resume
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-[#172554]">
                    Your Progress
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {completed.length} of {steps.length} steps completed
                  </p>
                </div>

                <span className="text-2xl font-bold text-[#172554]">
                  {progress}%
                </span>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#172554] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mb-5 mt-8 flex items-center gap-3">
              <Target className="text-[#172554]" size={25} />

              <div>
                <h2 className="text-xl font-bold text-[#172554]">
                  {analysis.role} Path
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your roadmap is based on your resume analysis.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {steps.length > 0 ? (
                steps.map((step, index) => {
                  const isCompleted = completed.includes(index)

                  return (
                    <div
                      key={step.skill}
                      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex gap-4">
                          <button
                            onClick={() => toggleStep(index)}
                            className="mt-1 shrink-0"
                            aria-label="Toggle completion"
                          >
                            {isCompleted ? (
                              <CheckCircle className="text-green-600" size={27} />
                            ) : (
                              <Circle className="text-slate-500" size={27} />
                            )}
                          </button>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-bold text-[#172554]">
                                {index + 1}. {step.title}
                              </h3>

                              {isCompleted && (
                                <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                                  Completed
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-sm text-slate-500">
                              {step.description}
                            </p>

                            <div className="mt-3 flex gap-4 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <BookOpen size={14} />
                                {step.level}
                              </span>

                              <span className="flex items-center gap-1">
                                <Clock size={14} />
                                {step.duration}
                              </span>
                            </div>
                          </div>
                        </div>

                        <a
                          href={step.resource}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-[#172554] hover:text-blue-700 hover:underline sm:ml-10"
                        >
                          Learn Now
                          <ExternalLink size={15} />
                        </a>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
                  <CheckCircle className="mx-auto mb-3 text-green-600" size={42} />

                  <h3 className="text-xl font-bold text-[#172554]">
                    Excellent! All Skills Matched
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Your resume contains all the required skills for this role.
                    There are no missing skills in your current roadmap.
                  </p>
                </div>
              )}
            </div>

            {steps.length > 0 && progress === 100 && (
              <div className="mt-6 rounded-2xl bg-blue-50 p-6 text-center">
                <Trophy className="mx-auto mb-3 text-blue-700" size={40} />

                <h3 className="text-xl font-bold text-[#172554]">
                  Congratulations!
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  You completed your personalized learning roadmap.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-1 shrink-0 text-blue-700" />

                <div>
                  <h3 className="font-bold text-blue-900">
                    Personalized Learning
                  </h3>

                  <p className="mt-1 text-sm text-blue-800">
                    These learning steps are generated from the missing skills
                    identified in your resume analysis.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
