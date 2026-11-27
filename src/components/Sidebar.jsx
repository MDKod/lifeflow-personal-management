
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  CheckSquare,
  Target,
  Repeat,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  Leaf,
  Sprout,
} from 'lucide-react'

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'My Tasks', icon: CheckSquare, path: '/tasks' },
  { label: 'My Goals', icon: Target, path: '/goals' },
  { label: 'Habits', icon: Repeat, path: '/habits' },
  { label: 'Calendar', icon: CalendarDays, path: '/calendar' },
  { label: 'Analytics', icon: ChartNoAxesCombined, path: '/analytics' },
]

function Sidebar() {
  return (
    <aside className="relative flex min-h-screen w-64 shrink-0 flex-col overflow-hidden border-r border-[#E8ECE5] bg-white px-5 py-8">

      {/* Brand */}
      <div className="mb-12 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF0E8] text-[#526D57]">
          <Leaf size={25} strokeWidth={1.7} />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#526D57]">
            LifeFlow
          </h1>

          <p className="mt-1 text-[10px] text-[#929D93]">
            Plan your day. Build your life.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="relative z-10 flex-1 space-y-2">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#A0AAA0]">
          Menu
        </p>

        {menuItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#EAF0E8] text-[#526D57]'
                  : 'text-[#7B887F] hover:bg-[#F5F7F3]'
              }`
            }
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Settings */}
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `relative z-10 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
            isActive
              ? 'bg-[#EAF0E8] text-[#526D57]'
              : 'text-[#7B887F] hover:bg-[#F3F6F1] hover:text-[#526D57]'
          }`
        }
      >
        <Settings size={19} strokeWidth={1.8} />
        <span>Settings</span>
      </NavLink>

      {/* Botanical Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -left-4 text-[#EAF0E8]"
      >
        <Sprout size={125} strokeWidth={0.8} />
      </div>

    </aside>
  )
}

export default Sidebar
