
import { useEffect, useState } from 'react'

import {
  Plus,
  X,
  Check,
  Trash2,
  Flame,
  Sprout,
  CheckCircle2,
  Circle,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-habits'

const initialHabits = [
  {
    id: 1,
    title: 'Read 20 pages',
    category: 'Personal',
  },
  {
    id: 2,
    title: 'Practice React development',
    category: 'Learning',
  },
  {
    id: 3,
    title: 'Go for a walk',
    category: 'Health',
  },
]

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
    habits: initialHabits,
    completions: {},
  }
}

function Habits() {
  const [data, setData] = useState(getInitialData)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [newHabit, setNewHabit] = useState('')
  const [category, setCategory] = useState('Personal')

  const today = getToday()

  const todayCompletions = data.completions[today] || []

  const completedCount = todayCompletions.filter((id) =>
    data.habits.some((habit) => habit.id === id)
  ).length

  const totalHabits = data.habits.length

  const completionRate =
    totalHabits === 0
      ? 0
      : Math.round((completedCount / totalHabits) * 100)


  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      window.dispatchEvent(new Event('lifeflow-update'))
    } catch (error) {
      console.error('Habits could not be saved:', error)
    }
  }, [data])


  function handleAddHabit(event) {
    event.preventDefault()

    if (!newHabit.trim()) return

    const habit = {
      id: Date.now(),
      title: newHabit.trim(),
      category,
    }

    setData((prev) => ({
      ...prev,
      habits: [...prev.habits, habit],
    }))

    setNewHabit('')
    setCategory('Personal')
    setIsFormOpen(false)
  }

  function handleToggleHabit(id) {
    setData((prev) => {
      const completedToday = prev.completions[today] || []

      const isCompleted = completedToday.includes(id)

      const updatedCompletions = isCompleted
        ? completedToday.filter((habitId) => habitId !== id)
        : [...completedToday, id]

      return {
        ...prev,
        completions: {
          ...prev.completions,
          [today]: updatedCompletions,
        },
      }
    })
  }

  function handleDeleteHabit(id) {
    setData((prev) => {
      const updatedCompletions = { ...prev.completions }

      Object.keys(updatedCompletions).forEach((date) => {
        updatedCompletions[date] = updatedCompletions[date].filter(
          (habitId) => habitId !== id
        )
      })

      return {
        habits: prev.habits.filter((habit) => habit.id !== id),
        completions: updatedCompletions,
      }
    })
  }

  function getLastSevenDays() {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))

      const dateKey = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-')

      return {
        label: date.toLocaleDateString('en-US', {
          weekday: 'short',
        }),
        count: (data.completions[dateKey] || []).filter((id) =>
          data.habits.some((habit) => habit.id === id)
        ).length,
      }
    })
  }

  const weeklyActivity = getLastSevenDays()

  return (
    <main className="min-w-0 flex-1 px-8 py-8 lg:px-10">

      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-[#929D93]">
            Build consistency, one day at a time
          </p>

          <h1 className="text-3xl font-bold text-[#26352D]">
            My Habits
          </h1>

          <p className="mt-2 text-sm text-[#7B887F]">
            Small habits create big changes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#425B47]"
        >
          <Plus size={18} />
          Add Habit
        </button>
      </div>

      {/* Statistics */}
      <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Total Habits</p>
            <Sprout size={20} className="text-[#789078]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {totalHabits}
          </p>
          <p className="mt-2 text-xs text-[#929D93]">
            Your daily routines
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Completed Today</p>
            <CheckCircle2 size={20} className="text-[#789078]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {completedCount}/{totalHabits}
          </p>
          <p className="mt-2 text-xs text-[#929D93]">
            Habits completed today
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Daily Progress</p>
            <Flame size={20} className="text-[#B28B60]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {completionRate}%
          </p>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDF1EA]">
            <div
              className="h-full rounded-full bg-[#789078] transition-all"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Habit List */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 xl:col-span-2">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#26352D]">
                Daily Habits
              </h2>

              <p className="mt-1 text-sm text-[#929D93]">
                {completedCount} of {totalHabits} completed
              </p>
            </div>

            <span className="rounded-lg bg-[#EAF0E8] px-3 py-2 text-xs font-medium text-[#526D57]">
              Today
            </span>
          </div>

          <div className="space-y-3">

            {data.habits.length === 0 ? (
              <div className="rounded-xl bg-[#F7F8F4] px-4 py-10 text-center">
                <Sprout
                  size={30}
                  className="mx-auto mb-3 text-[#789078]"
                />

                <p className="font-medium text-[#526D57]">
                  No habits yet
                </p>

                <p className="mt-1 text-sm text-[#929D93]">
                  Add your first habit and start building a routine.
                </p>
              </div>
            ) : (
              data.habits.map((habit) => {
                const isCompleted = todayCompletions.includes(habit.id)

                return (
                  <div
                    key={habit.id}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition ${
                      isCompleted
                        ? 'border-[#DCE8DA] bg-[#F5F8F3]'
                        : 'border-[#EDF0EB] bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleHabit(habit.id)}
                      aria-pressed={isCompleted}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      {isCompleted ? (
                        <CheckCircle2
                          size={22}
                          className="shrink-0 text-[#66836A]"
                        />
                      ) : (
                        <Circle
                          size={22}
                          className="shrink-0 text-[#B5C0B5]"
                        />
                      )}

                      <div className="min-w-0">
                        <p
                          className={`truncate text-sm font-medium ${
                            isCompleted
                              ? 'text-[#929D93] line-through'
                              : 'text-[#344638]'
                          }`}
                        >
                          {habit.title}
                        </p>

                        <p className="mt-1 text-xs text-[#929D93]">
                          {habit.category}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-3">
                      {isCompleted && (
                        <span className="text-xs font-medium text-[#66836A]">
                          Done
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteHabit(habit.id)}
                        aria-label={`Delete ${habit.title}`}
                        className="rounded-lg p-2 text-[#A0AAA0] transition hover:bg-[#FCEEEE] hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                )
              })
            )}

          </div>
        </section>

        {/* Weekly Activity */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">

          <h2 className="text-lg font-semibold text-[#26352D]">
            Weekly Activity
          </h2>

          <p className="mt-1 text-sm text-[#929D93]">
            Your last 7 days
          </p>

          <div className="mt-8 flex h-44 items-end justify-between gap-2">
            {weeklyActivity.map((day, index) => {
              const height =
                totalHabits === 0
                  ? 0
                  : Math.max((day.count / totalHabits) * 100, day.count > 0 ? 8 : 0)

              return (
                <div
                  key={`${day.label}-${index}`}
                  className="flex flex-1 flex-col items-center gap-3"
                >
                  <span className="text-xs font-medium text-[#7B887F]">
                    {day.count}
                  </span>

                  <div className="flex h-28 w-full items-end justify-center rounded-lg bg-[#F3F6F1]">
                    <div
                      className="w-full rounded-lg bg-[#789078] transition-all"
                      style={{ height: `${height}%` }}
                      title={`${day.count} completed habits`}
                    />
                  </div>

                  <span className="text-xs text-[#929D93]">
                    {day.label}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-6 rounded-xl bg-[#F5F8F3] p-4">
            <p className="text-sm font-medium text-[#526D57]">
              Keep going!
            </p>

            <p className="mt-1 text-xs leading-5 text-[#7B887F]">
              Consistency matters more than perfection. Complete your habits
              one day at a time.
            </p>
          </div>

        </section>
      </div>

      {/* Add Habit Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="habit-form-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2
                id="habit-form-title"
                className="text-xl font-semibold text-[#26352D]"
              >
                Add New Habit
              </h2>

              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-[#929D93] hover:bg-[#F5F7F3]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddHabit} className="space-y-5">

              <div>
                <label
                  htmlFor="habit-title"
                  className="mb-2 block text-sm font-medium text-[#526D57]"
                >
                  Habit Name
                </label>

                <input
                  id="habit-title"
                  type="text"
                  value={newHabit}
                  onChange={(event) => setNewHabit(event.target.value)}
                  placeholder="e.g. Drink 2 liters of water"
                  required
                  className="w-full rounded-xl border border-[#E1E8DE] px-4 py-3 text-sm outline-none transition focus:border-[#789078] focus:ring-2 focus:ring-[#EAF0E8]"
                />
              </div>

              <div>
                <label
                  htmlFor="habit-category"
                  className="mb-2 block text-sm font-medium text-[#526D57]"
                >
                  Category
                </label>

                <select
                  id="habit-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-xl border border-[#E1E8DE] bg-white px-4 py-3 text-sm text-[#526D57] outline-none focus:border-[#789078]"
                >
                  <option value="Personal">Personal</option>
                  <option value="Learning">Learning</option>
                  <option value="Health">Health</option>
                  <option value="Work">Work</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 rounded-xl border border-[#E1E8DE] px-4 py-3 text-sm font-medium text-[#7B887F] hover:bg-[#F5F7F3]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#526D57] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#425B47]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Check size={17} />
                    Save Habit
                  </span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </main>
  )
}

export default Habits
