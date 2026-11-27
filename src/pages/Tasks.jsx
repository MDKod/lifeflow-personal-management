
import { useState, useEffect } from 'react'
import {
  Plus,
  Search,
  SlidersHorizontal,
  X,
  Circle,
  CheckCircle2,
  Trash2,
  Pencil,
} from 'lucide-react'

const STORAGE_KEY = 'lifeflow-tasks'

const initialTasks = [
  {
    id: 1,
    title: 'Complete project documentation',
    category: 'Work',
    priority: 'High',
    date: 'Today',
    completed: false,
    completedAt: null,
  },
  {
    id: 2,
    title: 'Read 20 pages of a book',
    category: 'Personal',
    priority: 'Medium',
    date: 'Today',
    completed: false,
    completedAt: null,
  },
  {
    id: 3,
    title: 'Practice React development',
    category: 'Learning',
    priority: 'High',
    date: 'Tomorrow',
    completed: false,
    completedAt: null,
  },
]

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY)

      if (!savedTasks) return initialTasks

      const parsedTasks = JSON.parse(savedTasks)

      return parsedTasks.map((task) => ({
        ...task,
        completedAt: task.completedAt ?? null,
      }))
    } catch (error) {
      console.error('Failed to load tasks:', error)
      return initialTasks
    }
  })

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState(null)

  const [newTask, setNewTask] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('Personal')
  const [date, setDate] = useState('Today')

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  // Save tasks and notify other components
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      window.dispatchEvent(new Event('lifeflow-update'))
    } catch (error) {
      console.error('Failed to save tasks:', error)
    }
  }, [tasks])

  // Task Statistics
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length

  const inProgressTasks = tasks.length - completedTasks

  // Search and Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Completed' && task.completed) ||
      (statusFilter === 'Pending' && !task.completed)

    return matchesSearch && matchesStatus
  })

  // Open New Task Form
  function handleOpenAddForm() {
    setEditingTaskId(null)
    setNewTask('')
    setPriority('Medium')
    setCategory('Personal')
    setDate('Today')
    setIsFormOpen(true)
  }

  // Open Edit Task Form
  function handleEditTask(task) {
    setEditingTaskId(task.id)
    setNewTask(task.title)
    setPriority(task.priority)
    setCategory(task.category)
    setDate(task.date)
    setIsFormOpen(true)
  }

  // Add or Update Task
  function handleSubmitTask(e) {
    e.preventDefault()

    if (!newTask.trim()) return

    if (editingTaskId !== null) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: newTask.trim(),
                priority,
                category,
                date,
              }
            : task
        )
      )
    } else {
      const task = {
        id: Date.now(),
        title: newTask.trim(),
        category,
        priority,
        date,
        completed: false,
        completedAt: null,
      }

      setTasks((prevTasks) => [...prevTasks, task])
    }

    handleCloseForm()
  }

  // Close Form
  function handleCloseForm() {
    setIsFormOpen(false)
    setEditingTaskId(null)
    setNewTask('')
    setPriority('Medium')
    setCategory('Personal')
    setDate('Today')
  }

  // Toggle Task Completion
  function handleToggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== id) return task

        const isNowCompleted = !task.completed

        return {
          ...task,
          completed: isNowCompleted,
          completedAt: isNowCompleted
            ? new Date().toISOString()
            : null,
        }
      })
    )
  }

  // Delete Task
  function handleDeleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  return (
    <main className="min-h-screen flex-1 p-8">

      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#929D93]">
            Manage your workflow
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#344638]">
            My Tasks
          </h1>

          <p className="mt-2 text-sm text-[#929D93]">
            Stay organized and get things done.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddForm}
          className="flex items-center gap-2 rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#405844]"
        >
          <Plus size={18} />
          Add New Task
        </button>
      </div>

      {/* Task Overview */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">Total Tasks</p>
          <h2 className="mt-2 text-3xl font-bold text-[#344638]">
            {tasks.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">In Progress</p>
          <h2 className="mt-2 text-3xl font-bold text-[#526D57]">
            {inProgressTasks}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#E8ECE5] bg-white p-5">
          <p className="text-sm text-[#929D93]">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-[#526D57]">
            {completedTasks}
          </h2>
        </div>

      </div>

      {/* Add / Edit Task Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmitTask}
          className="mb-8 rounded-2xl border border-[#E8ECE5] bg-white p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-[#344638]">
              {editingTaskId !== null
                ? 'Edit Task'
                : 'Create New Task'}
            </h2>

            <button
              type="button"
              onClick={handleCloseForm}
              aria-label="Close form"
              className="text-[#929D93] transition hover:text-[#526D57]"
            >
              <X size={20} />
            </button>
          </div>

          <label
            htmlFor="task-name"
            className="mb-2 block text-sm font-medium text-[#526D57]"
          >
            Task Name
          </label>

          <input
            id="task-name"
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What needs to be done?"
            required
            autoFocus
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none transition focus:border-[#526D57]"
          />

          <label
            htmlFor="task-category"
            className="mb-2 block text-sm font-medium text-[#526D57]"
          >
            Category
          </label>

          <select
            id="task-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Learning">Learning</option>
          </select>

          <label
            htmlFor="task-priority"
            className="mb-2 block text-sm font-medium text-[#526D57]"
          >
            Priority
          </label>

          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="mb-4 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label
            htmlFor="task-date"
            className="mb-2 block text-sm font-medium text-[#526D57]"
          >
            Due Date
          </label>

          <select
            id="task-date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mb-5 w-full rounded-xl border border-[#E8ECE5] px-4 py-3 text-sm outline-none focus:border-[#526D57]"
          >
            <option value="Today">Today</option>
            <option value="Tomorrow">Tomorrow</option>
            <option value="Later">Later</option>
          </select>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#526D57] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#405844]"
            >
              {editingTaskId !== null
                ? 'Update Task'
                : 'Save Task'}
            </button>

            <button
              type="button"
              onClick={handleCloseForm}
              className="rounded-xl border border-[#E8ECE5] px-5 py-3 text-sm font-medium text-[#7B887F] transition hover:bg-[#F5F7F3]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Task List */}
      <section className="rounded-2xl border border-[#E8ECE5] bg-white p-6">

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-[#344638]">
            All Tasks
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">

            <div className="flex items-center gap-2 rounded-xl border border-[#E8ECE5] px-3 py-2">
              <Search
                size={18}
                className="shrink-0 text-[#929D93]"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tasks..."
                aria-label="Search tasks"
                className="w-full bg-transparent text-sm text-[#344638] outline-none placeholder:text-[#929D93]"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#E8ECE5] px-3 py-2">
              <SlidersHorizontal
                size={18}
                className="shrink-0 text-[#929D93]"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter tasks by status"
                className="bg-transparent text-sm text-[#526D57] outline-none"
              >
                <option value="All">All Tasks</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="py-12 text-center">
            <CheckCircle2
              size={36}
              className="mx-auto mb-3 text-[#929D93]"
            />

            <h3 className="font-semibold text-[#344638]">
              {tasks.length === 0
                ? 'No tasks yet'
                : 'No matching tasks'}
            </h3>

            <p className="mt-2 text-sm text-[#929D93]">
              {tasks.length === 0
                ? 'Add your first task and start organizing your day.'
                : 'Try another search term or change the filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-xl border border-[#EEF0EB] p-4 transition hover:bg-[#FAFBF8]"
              >

                <div className="flex min-w-0 items-center gap-3">

                  <button
                    type="button"
                    onClick={() => handleToggleTask(task.id)}
                    aria-label={
                      task.completed
                        ? 'Mark task as incomplete'
                        : 'Mark task as complete'
                    }
                    aria-pressed={task.completed}
                    className="shrink-0 text-[#526D57] transition hover:scale-110"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={21} />
                    ) : (
                      <Circle size={21} />
                    )}
                  </button>

                  <div className="min-w-0">
                    <h3
                      className={`wrap-break-word font-medium text-[#344638] ${
                        task.completed
                          ? 'line-through opacity-50'
                          : ''
                      }`}
                    >
                      {task.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#929D93]">
                      {task.category} · {task.date}
                    </p>
                  </div>

                </div>

                <div className="ml-3 flex shrink-0 items-center gap-2">

                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      task.priority === 'High'
                        ? 'bg-[#FCEBE7] text-[#C47765]'
                        : task.priority === 'Low'
                          ? 'bg-[#EAF0E8] text-[#526D57]'
                          : 'bg-[#F5F0DE] text-[#A58B45]'
                    }`}
                  >
                    {task.priority}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleEditTask(task)}
                    aria-label={`Edit ${task.title}`}
                    className="rounded-lg p-2 text-[#929D93] transition hover:bg-[#EAF0E8] hover:text-[#526D57]"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="rounded-lg p-2 text-[#929D93] transition hover:bg-[#FCEBE7] hover:text-[#C47765]"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>
    </main>
  )
}

export default Tasks
