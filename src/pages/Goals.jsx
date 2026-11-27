
import { useState, useEffect } from 'react'
import {
  Plus,
  Target,
  Trash2,
  Pencil,
  X,
  CalendarDays,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-goals'

const initialGoals = [
  {
    id: 1,
    title: 'Become a Full-Stack Developer',
    category: 'Career',
    deadline: '2027-06-30',
    progress: 65,
  },
  {
    id: 2,
    title: 'Read 12 Books',
    category: 'Personal',
    deadline: '2027-12-31',
    progress: 40,
  },
  {
    id: 3,
    title: 'Learn Advanced React',
    category: 'Learning',
    deadline: '2027-03-30',
    progress: 25,
  },
]

function Goals() {
  const [goals, setGoals] = useState(() => {
    try {
      const savedGoals = localStorage.getItem(STORAGE_KEY)
      return savedGoals ? JSON.parse(savedGoals) : initialGoals
    } catch (error) {
      console.error('Failed to load goals:', error)
      return initialGoals
    }
  })

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingGoalId, setEditingGoalId] = useState(null)

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Personal')
  const [deadline, setDeadline] = useState('')
  const [progress, setProgress] = useState(0)

  // Save goals and synchronize the Dashboard.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals))
      window.dispatchEvent(new Event('lifeflow-update'))
    } catch (error) {
      console.error('Failed to save goals:', error)
    }
  }, [goals])

  const completedGoals = goals.filter(
    (goal) => goal.progress === 100
  ).length

  const averageProgress = goals.length
    ? Math.round(
        goals.reduce((total, goal) => total + goal.progress, 0) /
          goals.length
      )
    : 0

  function handleCloseForm() {
    setIsFormOpen(false)
    setEditingGoalId(null)
    setTitle('')
    setCategory('Personal')
    setDeadline('')
    setProgress(0)
  }

  function handleOpenAddForm() {
    handleCloseForm()
    setIsFormOpen(true)
  }

  function handleEditGoal(goal) {
    setEditingGoalId(goal.id)
    setTitle(goal.title)
    setCategory(goal.category)
    setDeadline(goal.deadline)
    setProgress(goal.progress)
    setIsFormOpen(true)
  }

  function handleSubmitGoal(e) {
    e.preventDefault()

    if (!title.trim()) return

    const goalData = {
      title: title.trim(),
      category,
      deadline,
      progress: Number(progress),
    }

    if (editingGoalId !== null) {
      setGoals((prevGoals) =>
        prevGoals.map((goal) =>
          goal.id === editingGoalId
            ? { ...goal, ...goalData }
            : goal
        )
      )
    } else {
      setGoals((prevGoals) => [
        ...prevGoals,
        {
          id: Date.now(),
          ...goalData,
        },
      ])
    }

    handleCloseForm()
  }

  function handleDeleteGoal(id) {
    setGoals((prevGoals) =>
      prevGoals.filter((goal) => goal.id !== id)
    )
  }

  return (
    <main className="min-h-screen flex-1 p-8">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#929D93]">
            Set goals. Make progress.
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#344638]">
            My Goals
          </h1>

          <p className="mt-2 text-sm text-[#929D93]">
            Turn your ambitions into achievements.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddForm}
          className="flex items-center gap-2 rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#405844]"
        >
          <Plus size={18} />
          Add New Goal
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">Total Goals</p>
          <h2 className="mt-2 text-3xl font-bold text-[#344638]">
            {goals.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">Completed Goals</p>
          <h2 className="mt-2 text-3xl font-bold text-[#526D57]">
            {completedGoals}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">Average Progress</p>
          <h2 className="mt-2 text-3xl font-bold text-[#526D57]">
            {averageProgress}%
          </h2>
        </div>
      </div>

      {/* Goal Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmitGoal}
          className="mb-8 rounded-2xl border border-[#E8ECE5] bg-white p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-[#344638]">
              {editingGoalId !== null ? 'Edit Goal' : 'Create New Goal'}
            </h2>

            <button
              type="button"
              onClick={handleCloseForm}
              aria-label="Close form"
              className="text-[#929D93] hover:text-[#526D57]"
            >
              <X size={20} />
            </button>
          </div>

          <label className="mb-2 block text-sm font-medium text-[#526D57]">
            Goal Name
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you want to achieve?"
            required
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          />

          <label className="mb-2 block text-sm font-medium text-[#526D57]">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          >
            <option value="Personal">Personal</option>
            <option value="Career">Career</option>
            <option value="Learning">Learning</option>
            <option value="Health">Health</option>
          </select>

          <label className="mb-2 block text-sm font-medium text-[#526D57]">
            Deadline
          </label>

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          />

          <label className="mb-2 block text-sm font-medium text-[#526D57]">
            Progress: {progress}%
          </label>

          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="mb-5 mt-3 h-1 w-full cursor-pointer accent-[#526D57]"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white hover:bg-[#405844]"
            >
              {editingGoalId !== null ? 'Update Goal' : 'Save Goal'}
            </button>

            <button
              type="button"
              onClick={handleCloseForm}
              className="rounded-xl border border-[#E8ECE5] px-5 py-3 text-sm text-[#7B887F] hover:bg-[#F5F7F3]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Goals List */}
      <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
        <h2 className="mb-6 text-lg font-semibold text-[#344638]">
          Your Goals
        </h2>

        {goals.length === 0 ? (
          <div className="py-12 text-center">
            <Target
              size={36}
              className="mx-auto mb-3 text-[#929D93]"
            />

            <h3 className="font-semibold text-[#344638]">
              No goals yet
            </h3>

            <p className="mt-2 text-sm text-[#929D93]">
              Create your first goal and start making progress.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="rounded-xl border border-[#EEF0EB] p-5 transition hover:bg-[#FAFBF8]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-[#344638]">
                      {goal.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#929D93]">
                      <span>{goal.category}</span>

                      {goal.deadline && (
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          {goal.deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => handleEditGoal(goal)}
                      aria-label={`Edit ${goal.title}`}
                      className="rounded-lg p-2 text-[#929D93] hover:bg-[#EAF0E8] hover:text-[#526D57]"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteGoal(goal.id)}
                      aria-label={`Delete ${goal.title}`}
                      className="rounded-lg p-2 text-[#929D93] hover:bg-[#FCEBE7] hover:text-[#C47765]"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Single visual progress bar */}
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-[#929D93]">
                      Progress
                    </span>

                    <span className="font-semibold text-[#526D57]">
                      {goal.progress}%
                    </span>
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full bg-[#EEF0EB]"
                    role="progressbar"
                    aria-valuenow={goal.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${goal.title} progress`}
                  >
                    <div
                      className="h-full rounded-full bg-[#78977B] transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Goals
