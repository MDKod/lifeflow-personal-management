
import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const TASKS_KEY = 'lifeflow-tasks'
const HABITS_KEY = 'lifeflow-habits'

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function createEmptyWeek() {
  const today = new Date()

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))

    return {
      date: getDateKey(date),
      day: date.toLocaleDateString('en-US', {
        weekday: 'short',
      }),
      tasks: 0,
      habits: 0,
    }
  })
}

function getWeeklyData() {
  try {
    const savedTasks = localStorage.getItem(TASKS_KEY)
    const savedHabits = localStorage.getItem(HABITS_KEY)

    const tasks = savedTasks ? JSON.parse(savedTasks) : []
    const habitData = savedHabits
      ? JSON.parse(savedHabits)
      : { habits: [], completions: {} }

    const habits = habitData.habits || []
    const completions = habitData.completions || {}

    const weeklyData = createEmptyWeek()

    return weeklyData.map((day) => {
      // Count tasks completed on this date
      const completedTasks = tasks.filter((task) => {
        if (!task.completed || !task.completedAt) {
          return false
        }

        const completedDate = new Date(task.completedAt)

        if (Number.isNaN(completedDate.getTime())) {
          return false
        }

        return getDateKey(completedDate) === day.date
      }).length

      // Count habits completed on this date
      const completedHabitIds = completions[day.date] || []

      const completedHabits = completedHabitIds.filter((id) =>
        habits.some((habit) => habit.id === id)
      ).length

      return {
        ...day,
        tasks: completedTasks,
        habits: completedHabits,
      }
    })
  } catch (error) {
    console.error('Weekly activity could not be loaded:', error)
    return createEmptyWeek()
  }
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const tasks = payload.find(
      (item) => item.dataKey === 'tasks'
    )?.value ?? 0

    const habits = payload.find(
      (item) => item.dataKey === 'habits'
    )?.value ?? 0

    return (
      <div className="rounded-xl border border-[#E8ECE5] bg-white px-4 py-3 shadow-lg">
        <p className="text-xs font-medium text-[#929D93]">
          {label}
        </p>

        <p className="mt-2 text-sm font-semibold text-[#526D57]">
          {tasks} completed tasks
        </p>

        <p className="mt-1 text-sm font-semibold text-[#A0AE91]">
          {habits} completed habits
        </p>
      </div>
    )
  }

  return null
}

function WeeklyActivityChart() {
  const [weeklyData, setWeeklyData] = useState(getWeeklyData)

  useEffect(() => {
    const updateChart = () => {
      setWeeklyData(getWeeklyData())
    }

    window.addEventListener('storage', updateChart)
    window.addEventListener('lifeflow-update', updateChart)

    return () => {
      window.removeEventListener('storage', updateChart)
      window.removeEventListener('lifeflow-update', updateChart)
    }
  }, [])

  return (
    <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#344638]">
            Weekly Activity
          </h2>

          <p className="mt-1 text-sm text-[#929D93]">
            Your completed tasks and habits
          </p>
        </div>

        <div className="rounded-lg bg-[#F2F5EF] px-3 py-2">
          <span className="text-xs font-medium text-[#526D57]">
            Last 7 days
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyData}
            margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
            barCategoryGap="25%"
          >
            <CartesianGrid
              strokeDasharray="3 5"
              vertical={false}
              stroke="#EDF0EA"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#929D93', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#929D93', fontSize: 12 }}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: '#F5F7F3' }}
            />

            <Legend
              verticalAlign="bottom"
              height={30}
              iconType="circle"
              wrapperStyle={{
                fontSize: '12px',
                color: '#929D93',
              }}
            />

            <Bar
              dataKey="tasks"
              name="Tasks"
              fill="#526D57"
              radius={[5, 5, 0, 0]}
              maxBarSize={24}
              animationDuration={800}
            />

            <Bar
              dataKey="habits"
              name="Habits"
              fill="#A0AE91"
              radius={[5, 5, 0, 0]}
              maxBarSize={24}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default WeeklyActivityChart
