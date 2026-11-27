
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'

const STORAGE_KEY = 'lifeflow-calendar'

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getSavedEvents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch (error) {
    console.error('Calendar events could not be loaded:', error)
    return {}
  }
}

function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [events] = useState(getSavedEvents)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const todayKey = getDateKey(new Date())
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  function changeMonth(direction) {
    setCurrentDate(new Date(year, month + direction, 1))
  }

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const upcomingEvents = Object.values(events).reduce(
    (total, dayEvents) => total + dayEvents.length,
    0
  )

  return (
    <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#26352D]">
            Mini Calendar
          </h2>
          <p className="mt-1 text-xs text-[#929D93]">
            Keep track of your days
          </p>
        </div>

        <div className="rounded-xl bg-[#EAF0E8] p-2 text-[#526D57]">
          <CalendarDays size={20} />
        </div>
      </div>

      {/* Month Navigation */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#344638]">
          {monthName}
        </h3>

        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="rounded-lg p-1.5 text-[#526D57] transition hover:bg-[#F5F7F3]"
          >
            <ChevronLeft size={17} />
          </button>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
            className="rounded-lg p-1.5 text-[#526D57] transition hover:bg-[#F5F7F3]"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="mb-2 grid grid-cols-7">
        {weekdays.map((day, index) => (
          <div
            key={`${day}-${index}`}
            className="py-2 text-center text-xs font-medium text-[#929D93]"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-y-2">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />
          }

          const dateKey = getDateKey(new Date(year, month, day))
          const isToday = dateKey === todayKey
          const hasEvents = (events[dateKey] || []).length > 0

          return (
            <div
              key={dateKey}
              className="flex flex-col items-center justify-center gap-1 py-1"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs transition ${
                  isToday
                    ? 'bg-[#526D57] font-semibold text-white'
                    : 'text-[#526D57]'
                }`}
              >
                {day}
              </span>

              <span
                className={`h-1 w-1 rounded-full ${
                  hasEvents ? 'bg-[#789078]' : 'bg-transparent'
                }`}
              />
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-[#EDF0EB] pt-4">
        <div>
          <p className="text-xs text-[#929D93]">Planned events</p>
          <p className="mt-1 text-sm font-semibold text-[#526D57]">
            {upcomingEvents} events
          </p>
        </div>

        <NavLink
          to="/calendar"
          className="rounded-lg bg-[#F0F4ED] px-3 py-2 text-xs font-semibold text-[#526D57] transition hover:bg-[#E5EDE2]"
        >
          View Calendar
        </NavLink>
      </div>
    </section>
  )
}

export default MiniCalendar
