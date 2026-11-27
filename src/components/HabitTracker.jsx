
import { useEffect, useState } from 'react'
import {
  Check,
  Droplets,
  BookOpen,
  Dumbbell,
  Sparkles,
  Sprout,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-habits'

const categoryIcons = {
  Health: Droplets,
  Personal: BookOpen,
  'Personal Growth': BookOpen,
  Learning: Sprout,
  Fitness: Dumbbell,
  Work: Sparkles,
}

function getToday() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getInitialData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)

    if (savedData) {
      return JSON.parse(savedData)
    }
  } catch (error) {
    console.error('Habits could not be loaded:', error)
  }

  return {
    habits: [],
    completions: {},
  }
}

function HabitTracker() {
  const [data, setData] = useState(getInitialData)

  const today = getToday()

  // Listen for habit updates
  useEffect(() => {
    function updateHabits() {
      setData(getInitialData())
    }

    window.addEventListener('storage', updateHabits)
    window.addEventListener('lifeflow-update', updateHabits)

    return () => {
      window.removeEventListener('storage', updateHabits)
      window.removeEventListener('lifeflow-update', updateHabits)
    }
  }, [])

  const habits = data.habits || []
  const todayCompletions = data.completions?.[today] || []

  const completedHabits = habits.filter((habit) =>
    todayCompletions.includes(habit.id)
  ).length

  const totalHabits = habits.length

  const completionRate =
    totalHabits === 0
      ? 0
      : Math.round((completedHabits / totalHabits) * 100)

  return (
    <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#344638]">
            Daily Habits
          </h2>

          <p className="mt-1 text-sm text-[#929D93]">
            Small steps make a big difference
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F5EF] text-[#718A72]">
          <Sparkles size={20} />
        </div>
      </div>

      {/* Daily Progress */}
      <div className="mb-6 rounded-xl bg-[#F7F8F4] p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#526D57]">
              Today's progress
            </p>

            <p className="mt-1 text-xs text-[#929D93]">
              Keep up your good work!
            </p>
          </div>

          <span className="text-lg font-semibold text-[#526D57]">
            {completedHabits}/{totalHabits}
          </span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-[#E6EBE2]"
          role="progressbar"
          aria-label="Daily habit completion"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-[#718A72] transition-all duration-700"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <p className="mt-2 text-right text-xs font-medium text-[#718A72]">
          {completionRate}% completed
        </p>
      </div>

      {/* Habit List */}
      <div className="space-y-3">
        {habits.length === 0 ? (
          <div className="rounded-xl bg-[#F7F8F4] px-4 py-8 text-center">
            <Sprout
              size={28}
              className="mx-auto mb-3 text-[#718A72]"
            />

            <p className="text-sm font-medium text-[#526D57]">
              No habits yet
            </p>

            <p className="mt-1 text-xs text-[#929D93]">
              Add your first habit to get started.
            </p>
          </div>
        ) : (
          habits.slice(0, 3).map((habit) => {
            const Icon = categoryIcons[habit.category] || Sprout
            const isCompleted = todayCompletions.includes(habit.id)

            return (
              <div
                key={habit.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#EEF1EB] p-4 transition-colors hover:bg-[#FAFBF8]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#718A72]">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">
                    <h3 className={`truncate text-sm font-medium ${
                      isCompleted
                        ? 'text-[#929D93] line-through'
                        : 'text-[#526D57]'
                    }`}>
                      {habit.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#929D93]">
                      {habit.category}
                    </p>
                  </div>
                </div>

                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isCompleted
                      ? 'bg-[#718A72] text-white'
                      : 'border border-[#DCE3D9] text-transparent'
                  }`}
                  aria-label={isCompleted ? 'Completed' : 'Not completed'}
                >
                  {isCompleted && <Check size={17} />}
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default HabitTracker
