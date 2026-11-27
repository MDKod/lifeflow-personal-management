
import { useState } from 'react'

import {
  UserRound,
  Database,
  Download,
  Trash2,
  Info,
  Save,
  ShieldCheck,
} from 'lucide-react'

const STORAGE_KEYS = [
  'lifeflow-tasks',
  'lifeflow-goals',
  'lifeflow-habits',
  'lifeflow-calendar',
  'lifeflow-profile',
]

const getInitialProfile = () => {
  const defaultProfile = {
    name: 'LifeFlow User',
    email: '',
  }

  try {
    const savedProfile = localStorage.getItem('lifeflow-profile')

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile)

      return {
        ...defaultProfile,
        ...parsedProfile,
      }
    }
  } catch (error) {
    console.error('Profile could not be loaded:', error)
  }

  return defaultProfile
}

function Settings() {
  const [profile, setProfile] = useState(getInitialProfile)
  const [message, setMessage] = useState('')

  const handleProfileChange = (event) => {
    const { name, value } = event.target

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }))
  }

  const handleSaveProfile = (event) => {
    event.preventDefault()

    try {
      localStorage.setItem(
        'lifeflow-profile',
        JSON.stringify(profile)
      )

      setMessage('Profile updated successfully.')
    } catch (error) {
      console.error('Profile could not be saved:', error)
      setMessage('Profile could not be saved.')
    }
  }

  const handleExportData = () => {
    try {
      const appData = {}

      STORAGE_KEYS.forEach((key) => {
        const value = localStorage.getItem(key)

        appData[key] = value ? JSON.parse(value) : null
      })

      const file = new Blob(
        [JSON.stringify(appData, null, 2)],
        { type: 'application/json' }
      )

      const url = URL.createObjectURL(file)
      const link = document.createElement('a')

      link.href = url
      link.download = 'lifeflow-backup.json'
      link.click()

      URL.revokeObjectURL(url)

      setMessage('Your data has been exported successfully.')
    } catch (error) {
      console.error('Data export failed:', error)
      setMessage('Data export failed.')
    }
  }

  const handleResetData = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete all LifeFlow data? This action cannot be undone.'
    )

    if (!confirmed) return

    STORAGE_KEYS.forEach((key) => {
      localStorage.removeItem(key)
    })

    window.location.reload()
  }

  return (
    <main className="flex-1 min-w-0 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-[#7B887F] mb-2">
            PERSONALIZE YOUR EXPERIENCE
          </p>

          <h1 className="text-3xl font-semibold text-[#26352D]">
            Settings
          </h1>

          <p className="text-[#929D93] mt-2">
            Manage your profile and application preferences.
          </p>
        </div>

        {/* Profile Section */}
        <section className="bg-white border border-[#E8ECE5] rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-[#EAF0E8] flex items-center justify-center">
              <UserRound className="w-5 h-5 text-[#526D57]" />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Profile
              </h2>

              <p className="text-sm text-[#929D93]">
                Update your personal information.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-sm font-medium text-[#526057] mb-2"
                >
                  Display Name
                </label>

                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-[#E2E8DF] rounded-xl px-4 py-3 text-sm text-[#344638] outline-none focus:border-[#829A83] focus:ring-2 focus:ring-[#EAF0E8]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-sm font-medium text-[#526057] mb-2"
                >
                  Email Address
                </label>

                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                  className="w-full border border-[#E2E8DF] rounded-xl px-4 py-3 text-sm text-[#344638] outline-none focus:border-[#829A83] focus:ring-2 focus:ring-[#EAF0E8]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex items-center gap-2 bg-[#526D57] hover:bg-[#435B48] text-white px-5 py-3 rounded-xl text-sm font-medium transition-colors"
            >
              <Save size={16} />
              Save Changes
            </button>
          </form>

          {message && (
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-[#526D57] mt-4"
            >
              {message}
            </p>
          )}
        </section>

        {/* Data Management Section */}
        <section className="bg-white border border-[#E8ECE5] rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-[#EAF0E8] flex items-center justify-center">
              <Database className="w-5 h-5 text-[#526D57]" />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Data Management
              </h2>

              <p className="text-sm text-[#929D93]">
                Export or reset your application data.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-[#EEF1EB]">
            <div>
              <h3 className="text-sm font-medium text-[#344638]">
                Export Your Data
              </h3>

              <p className="text-sm text-[#929D93] mt-1">
                Download a backup of your LifeFlow data.
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportData}
              className="flex items-center justify-center gap-2 border border-[#DCE5D9] text-[#526D57] hover:bg-[#F3F6F1] px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              <Download size={16} />
              Export Data
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-5">
            <div>
              <h3 className="text-sm font-medium text-[#344638]">
                Reset Application Data
              </h3>

              <p className="text-sm text-[#929D93] mt-1">
                Permanently delete your saved tasks, goals, habits and events.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetData}
              className="flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              <Trash2 size={16} />
              Reset Data
            </button>
          </div>
        </section>

        {/* Privacy Section */}
        <section className="bg-white border border-[#E8ECE5] rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#EAF0E8] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#526D57]" />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                Privacy
              </h2>

              <p className="text-sm text-[#929D93] mt-1">
                Your LifeFlow data is stored locally in your browser.
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-white border border-[#E8ECE5] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-[#EAF0E8] flex items-center justify-center">
              <Info className="w-5 h-5 text-[#526D57]" />
            </div>

            <div>
              <h2 className="font-semibold text-[#26352D]">
                About LifeFlow
              </h2>

              <p className="text-sm text-[#929D93]">
                Your personal productivity companion.
              </p>
            </div>
          </div>

          <p className="text-sm text-[#7B887F] leading-6">
            LifeFlow helps you organize your tasks, track your goals,
            build consistent habits and manage your daily schedule.
            Everything you need to create a more balanced and productive life.
          </p>

          <div className="mt-5 pt-4 border-t border-[#EEF1EB] flex items-center justify-between">
            <span className="text-sm text-[#929D93]">
              LifeFlow Personal Management
            </span>

            <span className="text-sm font-medium text-[#526D57]">
              Version 1.0.0
            </span>
          </div>
        </section>

      </div>
    </main>
  )
}

export default Settings
