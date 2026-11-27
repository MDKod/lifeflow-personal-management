
import { useEffect, useState } from 'react'

import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CalendarDays,
  X,
  Trash2,
  Clock,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-calendar'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getInitialEvents() {
  try {
    const savedEvents = localStorage.getItem(STORAGE_KEY)
    return savedEvents ? JSON.parse(savedEvents) : {}
  } catch (error) {
    console.error('Calendar events could not be loaded:', error)
    return {}
  }
}

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(getDateKey(new Date()))
  const [events, setEvents] = useState(getInitialEvents)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [eventTitle, setEventTitle] = useState('')
  const [eventTime, setEventTime] = useState('09:00')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    } catch (error) {
      console.error('Calendar events could not be saved:', error)
    }
  }, [events])

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const selectedEvents = events[selectedDate] || []

  function changeMonth(direction) {
    setCurrentDate(new Date(year, month + direction, 1))
  }

  function handleSelectDate(day) {
    const date = new Date(year, month, day)
    setSelectedDate(getDateKey(date))
  }

  function handleAddEvent(event) {
    event.preventDefault()

    if (!eventTitle.trim()) return

    const newEvent = {
      id: Date.now(),
      title: eventTitle.trim(),
      time: eventTime,
    }

    setEvents((prev) => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), newEvent].sort(
        (a, b) => a.time.localeCompare(b.time)
      ),
    }))

    setEventTitle('')
    setEventTime('09:00')
    setIsFormOpen(false)
  }

  function handleDeleteEvent(id) {
    setEvents((prev) => ({
      ...prev,
      [selectedDate]: (prev[selectedDate] || []).filter(
        (item) => item.id !== id
      ),
    }))
  }

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  const todayKey = getDateKey(new Date())

  return (
    <main className="min-w-0 flex-1 px-8 py-8 lg:px-10">

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-[#929D93]">
            Organize your time and stay on track
          </p>

          <h1 className="text-3xl font-bold text-[#26352D]">
            Calendar
          </h1>

          <p className="mt-2 text-sm text-[#7B887F]">
            Keep your plans in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#425B47]"
        >
          <Plus size={18} />
          Add Event
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Calendar */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6 xl:col-span-2">

          <div className="mb-7 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#26352D]">
              {monthName}
            </h2>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
                className="rounded-lg border border-[#E8ECE5] p-2 text-[#526D57] hover:bg-[#F5F7F3]"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                onClick={() => {
                  const today = new Date()
                  setCurrentDate(today)
                  setSelectedDate(getDateKey(today))
                }}
                className="rounded-lg border border-[#E8ECE5] px-3 py-2 text-xs font-medium text-[#526D57] hover:bg-[#F5F7F3]"
              >
                Today
              </button>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
                className="rounded-lg border border-[#E8ECE5] p-2 text-[#526D57] hover:bg-[#F5F7F3]"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          {/* Weekday Names */}
          <div className="mb-3 grid grid-cols-7 gap-2">
            {weekdays.map((day) => (
              <div
                key={day}
                className="py-2 text-center text-xs font-semibold text-[#929D93]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => {
              if (day === null) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-16 rounded-xl"
                  />
                )
              }

              const dateKey = getDateKey(new Date(year, month, day))
              const isToday = dateKey === todayKey
              const isSelected = dateKey === selectedDate
              const hasEvents = (events[dateKey] || []).length > 0

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => handleSelectDate(day)}
                  aria-pressed={isSelected}
                  className={`relative flex min-h-16 flex-col items-center justify-center gap-2 rounded-xl text-sm transition ${
                    isSelected
                      ? 'bg-[#526D57] font-semibold text-white'
                      : isToday
                        ? 'border border-[#789078] bg-[#F5F8F3] font-semibold text-[#526D57]'
                        : 'text-[#526D57] hover:bg-[#F5F7F3]'
                  }`}
                >
                  {day}

                  {hasEvents && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-[#789078]'
                      }`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex items-center gap-5 border-t border-[#EDF0EB] pt-5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#526D57]" />
              <span className="text-xs text-[#929D93]">Selected day</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-[#789078]" />
              <span className="text-xs text-[#929D93]">Today</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#789078]" />
              <span className="text-xs text-[#929D93]">Has events</span>
            </div>
          </div>
        </section>

        {/* Selected Day Events */}
        <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">

          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 text-[#789078]">
              <CalendarDays size={19} />

              <span className="text-xs font-semibold uppercase tracking-wide">
                Selected Date
              </span>
            </div>

            <h2 className="text-xl font-semibold text-[#26352D]">
              {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
                'en-US',
                {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                }
              )}
            </h2>

            <p className="mt-1 text-sm text-[#929D93]">
              {selectedEvents.length} planned event
              {selectedEvents.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="space-y-3">

            {selectedEvents.length === 0 ? (
              <div className="rounded-xl bg-[#F7F8F4] px-4 py-10 text-center">
                <CalendarDays
                  size={30}
                  className="mx-auto mb-3 text-[#789078]"
                />

                <p className="font-medium text-[#526D57]">
                  No events planned
                </p>

                <p className="mt-1 text-xs text-[#929D93]">
                  Add an event to organize your day.
                </p>
              </div>
            ) : (
              selectedEvents.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#EDF0EB] p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-[#EAF0E8] p-2 text-[#526D57]">
                      <Clock size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#344638]">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-[#929D93]">
                        {item.time}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="rounded-lg p-2 text-[#A0AAA0] hover:bg-[#FCEEEE] hover:text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}

          </div>

          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#C8D5C5] py-3 text-sm font-medium text-[#526D57] transition hover:bg-[#F5F8F3]"
          >
            <Plus size={17} />
            Add Event
          </button>
        </section>
      </div>

      {/* Add Event Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-form-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2
                id="event-form-title"
                className="text-xl font-semibold text-[#26352D]"
              >
                Add New Event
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

            <form onSubmit={handleAddEvent} className="space-y-5">
              <div>
                <label
                  htmlFor="event-title"
                  className="mb-2 block text-sm font-medium text-[#526D57]"
                >
                  Event Name
                </label>

                <input
                  id="event-title"
                  type="text"
                  value={eventTitle}
                  onChange={(event) => setEventTitle(event.target.value)}
                  placeholder="e.g. Team meeting"
                  required
                  className="w-full rounded-xl border border-[#E1E8DE] px-4 py-3 text-sm outline-none transition focus:border-[#789078] focus:ring-2 focus:ring-[#EAF0E8]"
                />
              </div>

              <div>
                <label
                  htmlFor="event-date"
                  className="mb-2 block text-sm font-medium text-[#526D57]"
                >
                  Date
                </label>

                <input
                  id="event-date"
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E1E8DE] px-4 py-3 text-sm outline-none focus:border-[#789078]"
                />
              </div>

              <div>
                <label
                  htmlFor="event-time"
                  className="mb-2 block text-sm font-medium text-[#526D57]"
                >
                  Time
                </label>

                <input
                  id="event-time"
                  type="time"
                  value={eventTime}
                  onChange={(event) => setEventTime(event.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E1E8DE] px-4 py-3 text-sm outline-none focus:border-[#789078]"
                />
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
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </main>
  )
}

export default Calendar
