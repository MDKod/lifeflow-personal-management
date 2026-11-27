
import { useEffect, useState } from 'react'
import WeeklyActivityChart from '../components/WeeklyActivityChart'
import GoalProgress from '../components/GoalProgress'
import UpcomingTasks from '../components/UpcomingTasks'
import HabitTracker from '../components/HabitTracker'
import MiniCalendar from '../components/MiniCalendar'

const TASKS_KEY = 'lifeflow-tasks'
const GOALS_KEY = 'lifeflow-goals'

function readStorage(key) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : []
  } catch (error) {
    console.error(`Could not read ${key}:`, error)
    return []
  }
}

function Dashboard() {
  const [tasks, setTasks] = useState(() => readStorage(TASKS_KEY))
  const [goals, setGoals] = useState(() => readStorage(GOALS_KEY))

  useEffect(() => {
    const updateDashboard = () => {
      setTasks(readStorage(TASKS_KEY))
      setGoals(readStorage(GOALS_KEY))
    }

    window.addEventListener('storage', updateDashboard)
    window.addEventListener('lifeflow-update', updateDashboard)

    return () => {
      window.removeEventListener('storage', updateDashboard)
      window.removeEventListener('lifeflow-update', updateDashboard)
    }
  }, [])

  const completedTasks = tasks.filter(task => task.completed).length
  const activeGoals = goals.filter(goal => goal.progress < 100).length

  const today = new Date()

  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const stats = [
    {
      title: 'Total Tasks',
      value: tasks.length,
      detail: 'Tasks in your list',
    },
    {
      title: 'Completed',
      value: completedTasks,
      detail: 'Tasks completed',
    },
    {
      title: 'Active Goals',
      value: activeGoals,
      detail: 'Goals in progress',
    },
    {
      title: 'Habit Streak',
      value: '—',
      detail: 'Coming soon',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F7F8F4] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Welcome Banner */}
        <section className="relative min-h-[230px] overflow-hidden rounded-3xl bg-[#526D57] shadow-sm">
          <img
            src="/images/lifeflow-hero-banner.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#263D30]/80 via-[#263D30]/45 to-transparent" />

          <div className="relative z-10 flex min-h-[230px] flex-col justify-center p-6 text-white sm:p-10">
            <p className="mb-3 text-sm font-medium text-white/80">
              {formattedDate}
            </p>

            <h1 className="text-3xl font-semibold sm:text-4xl">
              Good day, Meryem! 🌿
            </h1>

            <p className="mt-3 text-lg text-white/90">
              Let's make today meaningful.
            </p>

            <p className="mt-1 max-w-lg text-sm text-white/75">
              Stay focused, celebrate small wins, and keep growing.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E8ECE5] bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-[#7B887F]">
                {stat.title}
              </p>

              <p className="mt-3 text-3xl font-semibold text-[#26352D]">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-[#929D93]">
                {stat.detail}
              </p>
            </div>
          ))}
        </section>

        {/* Weekly Activity and Goals */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <WeeklyActivityChart />
          <GoalProgress />
        </section>

        {/* Tasks, Habits and Calendar */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <UpcomingTasks />
          <HabitTracker />
          <MiniCalendar />
        </section>

      </div>
    </div>
  )
}

export default Dashboard
