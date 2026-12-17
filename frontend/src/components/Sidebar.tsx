import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  Users,
  CalendarDays,
  PanelLeft,
} from 'lucide-react'

const navigation = [
  { name: 'Home', path: '/', icon: House },
  { name: 'My Team', path: '/employees', icon: Users },
  { name: 'Scheduling', path: '/schedule', icon: CalendarDays },
]

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false)

  return (
    <aside
      className={`min-h-screen border-r border-(--border)
        bg-(--surface) transition-all duration-300
        ${expanded ? 'w-56' : 'w-20'} shrink-0`}
    >
      <div className="flex h-20 items-center justify-center
                      border-b border-(--border)">
        <button
          onClick={() => setExpanded(!expanded)}
          aria-label="Toggle sidebar"
          aria-expanded={expanded}
          className="rounded-lg p-3 transition hover:bg-red-500/10
                     hover:text-brand"
        >
          <PanelLeft size={24} />
        </button>
      </div>

      <nav className="flex flex-col gap-3 p-3">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              title={item.name}
              aria-label={item.name}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl p-4
                transition-all duration-200
                ${expanded ? '' : 'justify-center'}
                ${isActive
                  ? 'bg-brand text-white shadow-md'
                  : 'hover:bg-red-500/10 hover:text-brand'
                }`
              }
            >
              <Icon size={24} className="shrink-0" />

              {expanded && (
                <span className="whitespace-nowrap font-medium">
                  {item.name}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}