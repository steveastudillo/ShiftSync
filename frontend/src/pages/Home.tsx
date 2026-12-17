import { Link } from 'react-router-dom'
import { Users, CalendarDays, ChevronRight } from 'lucide-react'

const cards = [
  {
    title: 'My Team',
    path: '/employees',
    icon: Users,
  },
  {
    title: 'Scheduling',
    path: '/schedule',
    icon: CalendarDays,
  },
]

export default function Home() {
  return (
    <div className="space-y-6">

      <section
        className="relative overflow-hidden rounded-2xl
                   border border-(--border)
                   border-b-4 border-b-brand
                   bg-(--surface) p-8"
      >
        <div
          className="pointer-events-none absolute inset-0
                     opacity-50"
          style={{
            backgroundImage: `
              linear-gradient(
                135deg,
                transparent 45%,
                rgba(128,128,128,0.10) 45%,
                rgba(128,128,128,0.10) 60%,
                transparent 60%
              ),
              linear-gradient(
                125deg,
                transparent 65%,
                rgba(128,128,128,0.12) 65%,
                rgba(128,128,128,0.12) 80%,
                transparent 80%
              )
            `,
          }}
        />

        <div className="relative">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, Steve
          </h1>

          <p className="mt-2 text-xl text-(--secondary)">
            What would you like to do today?
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <Link
              key={card.path}
              to={card.path}
              className="group flex items-center justify-between
                         rounded-2xl border border-(--border)
                         bg-(--surface) p-8
                         transition-all duration-200
                         hover:-translate-y-1
                         hover:border-brand
                         hover:shadow-lg"
            >
              <div className="flex items-center gap-6">
                <div
                  className="flex h-16 w-16 shrink-0 items-center
                             justify-center rounded-full
                             bg-brand text-white
                             transition-transform
                             group-hover:scale-110"
                >
                  <Icon size={32} />
                </div>

                <h2 className="text-2xl font-semibold">
                  {card.title}
                </h2>
              </div>

              <ChevronRight
                size={30}
                className="transition-transform
                           group-hover:translate-x-1
                           group-hover:text-brand"
              />
            </Link>
          )
        })}
      </div>
    </div>
  )
}