
import { useEffect, useState } from 'react'
import { Target } from 'lucide-react'

const STORAGE_KEY = 'lifeflow-goals'

function readGoals() {
  try {
    const savedGoals = localStorage.getItem(STORAGE_KEY)
    return savedGoals ? JSON.parse(savedGoals) : []
  } catch (error) {
    console.error('Failed to load goals:', error)
    return []
  }
}

function GoalProgress() {
  const [goals, setGoals] = useState(readGoals)

  useEffect(() => {
    const updateGoals = () => {
      setGoals(readGoals())
    }

    window.addEventListener('storage', updateGoals)
    window.addEventListener('lifeflow-update', updateGoals)

    return () => {
      window.removeEventListener('storage', updateGoals)
      window.removeEventListener('lifeflow-update', updateGoals)
    }
  }, [])

  return (
    <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

      {/* Header */}
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#344638]">
            Goal Progress
          </h2>

          <p className="mt-1 text-sm text-[#929D93]">
            Keep moving towards your goals
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F5EF] text-[#526D57]">
          <Target size={21} strokeWidth={1.7} />
        </div>
      </div>

      {/* Goal List */}
      {goals.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-sm text-[#929D93]">
            No goals yet. Create your first goal!
          </p>
        </div>
      ) : (
        <div className="space-y-7">
          {goals.map((goal) => (
            <div key={goal.id}>

              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="truncate text-sm font-medium text-[#526D57]">
                  {goal.title}
                </span>

                <span className="shrink-0 text-sm font-semibold tabular-nums text-[#718A72]">
                  {goal.progress}%
                </span>
              </div>

              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF1EB]"
                role="progressbar"
                aria-label={`${goal.title} progress`}
                aria-valuenow={goal.progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-[#718A72] transition-all duration-700 ease-out"
                  style={{
                    width: `${goal.progress}%`,
                  }}
                />
              </div>

              {goal.progress === 100 && (
                <p className="mt-2 text-xs font-medium text-[#718A72]">
                  Goal completed!
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-7 rounded-xl bg-[#F7F8F4] px-4 py-3">
        <p className="text-xs text-[#7B887F]">
          Small steps every day lead to big achievements.
        </p>
      </div>

    </section>
  )
}

export default GoalProgress
