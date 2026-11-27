
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Circle,
  CalendarDays,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-tasks'

const priorityStyles = {
  High: 'bg-[#FBEDEA] text-[#B66B5D]',
  Medium: 'bg-[#F8F2E7] text-[#A88950]',
  Low: 'bg-[#EAF2EA] text-[#66836A]',
}

function readTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch (error) {
    console.error('Failed to load tasks:', error)
    return []
  }
}

function formatTaskDate(date) {
  if (!date) return 'No date'

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)

  const taskDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(taskDate.getTime())) return date

  if (taskDate.getTime() === today.getTime()) {
    return 'Today'
  }

  if (taskDate.getTime() === tomorrow.getTime()) {
    return 'Tomorrow'
  }

  return taskDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

function UpcomingTasks() {
  const [tasks, setTasks] = useState(readTasks)

  useEffect(() => {
    function updateTasks() {
      setTasks(readTasks())
    }

    window.addEventListener('storage', updateTasks)
    window.addEventListener('lifeflow-update', updateTasks)

    return () => {
      window.removeEventListener('storage', updateTasks)
      window.removeEventListener('lifeflow-update', updateTasks)
    }
  }, [])

  const upcomingTasks = tasks
    .filter((task) => !task.completed)
    .slice(0, 3)

  return (
    <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#344638]">
            Upcoming Tasks
          </h2>

          <p className="mt-1 text-sm text-[#929D93]">
            Stay on top of your priorities
          </p>
        </div>

        <NavLink
          to="/tasks"
          className="flex items-center gap-1 text-sm font-medium text-[#718A72] transition-colors hover:text-[#526D57]"
        >
          View all
          <ArrowUpRight size={15} />
        </NavLink>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {upcomingTasks.length === 0 ? (
          <div className="py-8 text-center">
            <CheckCircle2
              size={30}
              className="mx-auto mb-3 text-[#718A72]"
            />

            <p className="text-sm font-medium text-[#526D57]">
              All caught up!
            </p>

            <p className="mt-1 text-xs text-[#929D93]">
              You have no active tasks.
            </p>
          </div>
        ) : (
          upcomingTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#EEF1EB] p-4 transition-colors hover:bg-[#FAFBF8]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Circle
                  size={19}
                  strokeWidth={1.7}
                  className="shrink-0 text-[#AAB5AA]"
                />

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-[#526D57]">
                    {task.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#929D93]">
                    {task.category}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    priorityStyles[task.priority] ||
                    'bg-[#EEF1EB] text-[#718A72]'
                  }`}
                >
                  {task.priority}
                </span>

                <span className="flex items-center gap-1 text-xs text-[#929D93]">
                  <CalendarDays size={13} />
                  {formatTaskDate(task.date)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default UpcomingTasks
