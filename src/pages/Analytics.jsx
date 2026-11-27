
import { useEffect, useState } from 'react'

import {
  CheckCircle2,
  ListTodo,
  Target,
  Flame,
  TrendingUp,
  ChartNoAxesCombined,
} from 'lucide-react'

const STORAGE_KEYS = {
  tasks: 'lifeflow-tasks',
  goals: 'lifeflow-goals',
  habits: 'lifeflow-habits',
}

function readStorage(key, fallback) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : fallback
  } catch (error) {
    console.error(`Could not read ${key}:`, error)
    return fallback
  }
}

function getLastSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return {
      key: `${year}-${month}-${day}`,
      label: date.toLocaleDateString('en-US', {
        weekday: 'short',
      }),
    }
  })
}

function Analytics() {
  const [tasks, setTasks] = useState(() =>
    readStorage(STORAGE_KEYS.tasks, [])
  )

  const [goals, setGoals] = useState(() =>
    readStorage(STORAGE_KEYS.goals, [])
  )

  const [habitData, setHabitData] = useState(() =>
    readStorage(STORAGE_KEYS.habits, {
      habits: [],
      completions: {},
    })
  )

  useEffect(() => {
    function updateAnalytics() {
      setTasks(readStorage(STORAGE_KEYS.tasks, []))
      setGoals(readStorage(STORAGE_KEYS.goals, []))
      setHabitData(
        readStorage(STORAGE_KEYS.habits, {
          habits: [],
          completions: {},
        })
      )
    }

    window.addEventListener('storage', updateAnalytics)

    return () => {
      window.removeEventListener('storage', updateAnalytics)
    }
  }, [])

  const safeTasks = Array.isArray(tasks) ? tasks : []
  const safeGoals = Array.isArray(goals) ? goals : []

  const safeHabits = Array.isArray(habitData?.habits)
    ? habitData.habits
    : []

  const completions = habitData?.completions || {}

  const completedTasks = safeTasks.filter(
    (task) => task.completed === true || task.status === 'Completed'
  ).length

  const pendingTasks = safeTasks.length - completedTasks

  const taskRate =
    safeTasks.length === 0
      ? 0
      : Math.round((completedTasks / safeTasks.length) * 100)

  const averageGoalProgress =
    safeGoals.length === 0
      ? 0
      : Math.round(
          safeGoals.reduce(
            (total, goal) => total + (Number(goal.progress) || 0),
            0
          ) / safeGoals.length
        )

  const completedGoals = safeGoals.filter(
    (goal) => Number(goal.progress) >= 100
  ).length

  const today = new Date()
  const todayKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const todayCompletions = (completions[todayKey] || []).filter((id) =>
    safeHabits.some((habit) => habit.id === id)
  )

  const todayHabitRate =
    safeHabits.length === 0
      ? 0
      : Math.round((todayCompletions.length / safeHabits.length) * 100)

  const weeklyActivity = getLastSevenDays().map((day) => {
    const completedCount = (completions[day.key] || []).filter((id) =>
      safeHabits.some((habit) => habit.id === id)
    ).length

    return {
      ...day,
      count: completedCount,
    }
  })

  const maxWeeklyActivity = Math.max(
    ...weeklyActivity.map((day) => day.count),
    1
  )

  const categoryData = [
    {
      name: 'Work',
      count: safeTasks.filter((task) => task.category === 'Work').length,
    },
    {
      name: 'Personal',
      count: safeTasks.filter((task) => task.category === 'Personal').length,
    },
    {
      name: 'Learning',
      count: safeTasks.filter((task) => task.category === 'Learning').length,
    },
  ]

  return (
    <main className="min-w-0 flex-1 px-8 py-8 lg:px-10">

      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 text-sm text-[#929D93]">
          Understand your progress and celebrate your growth
        </p>

        <h1 className="text-3xl font-bold text-[#26352D]">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-[#7B887F]">
          Your personal productivity overview.
        </p>
      </div>

      {/* Overview Cards */}
      <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Total Tasks</p>
            <ListTodo size={20} className="text-[#789078]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {safeTasks.length}
          </p>

          <p className="mt-2 text-xs text-[#929D93]">
            {completedTasks} completed
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Task Completion</p>
            <CheckCircle2 size={20} className="text-[#789078]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {taskRate}%
          </p>

          <p className="mt-2 text-xs text-[#929D93]">
            {pendingTasks} tasks remaining
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Goal Progress</p>
            <Target size={20} className="text-[#789078]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {averageGoalProgress}%
          </p>

          <p className="mt-2 text-xs text-[#929D93]">
            {completedGoals} goals completed
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#7B887F]">Daily Habits</p>
            <Flame size={20} className="text-[#B28B60]" />
          </div>

          <p className="text-3xl font-bold text-[#26352D]">
            {todayHabitRate}%
          </p>

          <p className="mt-2 text-xs text-[#929D93]">
            {todayCompletions.length} of {safeHabits.length} completed
          </p>
        </div>

      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Task Completion */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#EAF0E8] p-2.5 text-[#526D57]">
              <ChartNoAxesCombined size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Task Overview
              </h2>

              <p className="text-xs text-[#929D93]">
                Completed vs remaining
              </p>
            </div>
          </div>

          <div className="mb-5 h-4 overflow-hidden rounded-full bg-[#EDF1EA]">
            <div
              className="h-full rounded-full bg-[#789078] transition-all"
              style={{ width: `${taskRate}%` }}
            />
          </div>

          <div className="flex flex-wrap justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#789078]" />
              <span className="text-sm text-[#7B887F]">
                Completed ({completedTasks})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#EDF1EA]" />
              <span className="text-sm text-[#7B887F]">
                Remaining ({pendingTasks})
              </span>
            </div>
          </div>

          <div className="mt-7 border-t border-[#EDF0EB] pt-5">
            <p className="mb-4 text-sm font-medium text-[#526D57]">
              Tasks by Category
            </p>

            <div className="space-y-4">
              {categoryData.map((category) => {
                const percentage =
                  safeTasks.length === 0
                    ? 0
                    : (category.count / safeTasks.length) * 100

                return (
                  <div key={category.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-[#7B887F]">
                        {category.name}
                      </span>

                      <span className="font-medium text-[#526D57]">
                        {category.count}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#EDF1EA]">
                      <div
                        className="h-full rounded-full bg-[#789078]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Goal Progress */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#EAF0E8] p-2.5 text-[#526D57]">
              <Target size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Goal Progress
              </h2>

              <p className="text-xs text-[#929D93]">
                Progress across your goals
              </p>
            </div>
          </div>

          {safeGoals.length === 0 ? (
            <p className="rounded-xl bg-[#F7F8F4] p-6 text-center text-sm text-[#929D93]">
              Add goals to see your progress here.
            </p>
          ) : (
            <div className="space-y-5">
              {safeGoals.map((goal) => {
                const progress = Math.min(
                  100,
                  Math.max(0, Number(goal.progress) || 0)
                )

                return (
                  <div key={goal.id}>
                    <div className="mb-2 flex justify-between gap-3">
                      <span className="truncate text-sm font-medium text-[#344638]">
                        {goal.title}
                      </span>

                      <span className="shrink-0 text-sm font-semibold text-[#526D57]">
                        {progress}%
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-label={`${goal.title} progress`}
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2 overflow-hidden rounded-full bg-[#EDF1EA]"
                    >
                      <div
                        className="h-full rounded-full bg-[#789078] transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div className="mt-7 rounded-xl bg-[#F5F8F3] p-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-[#66836A]" />

              <p className="text-sm font-medium text-[#526D57]">
                Keep moving forward
              </p>
            </div>

            <p className="mt-1 text-xs leading-5 text-[#7B887F]">
              Every small step brings you closer to your goals.
            </p>
          </div>
        </section>

        {/* Weekly Habit Activity */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 xl:col-span-2">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#EAF0E8] p-2.5 text-[#526D57]">
              <Flame size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Weekly Habit Activity
              </h2>

              <p className="text-xs text-[#929D93]">
                Completed habits over the last 7 days
              </p>
            </div>
          </div>

          <div className="flex h-52 items-end justify-between gap-3">
            {weeklyActivity.map((day) => {
              const height =
                maxWeeklyActivity === 0
                  ? 0
                  : (day.count / maxWeeklyActivity) * 100

              return (
                <div
                  key={day.key}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <span className="text-xs font-medium text-[#7B887F]">
                    {day.count}
                  </span>

                  <div className="flex h-36 w-full items-end rounded-lg bg-[#F3F6F1]">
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
        </section>

      </div>

      <p className="mt-6 text-xs text-[#A0AAA0]">
        Analytics are calculated from your saved LifeFlow data.
      </p>

    </main>
  )
}

export default Analytics
