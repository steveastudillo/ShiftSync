import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import type { Employee } from '../types/Employee'
import type { Shift } from '../types/Shift'

import { getEmployees } from '../services/employeeService'
import { getShifts } from '../services/shiftService'

function getMonday(date: Date) {
  const monday = new Date(date)
  const day = monday.getDay()

  monday.setDate(monday.getDate() - ((day + 6) % 7))
  monday.setHours(0, 0, 0, 0)

  return monday
}

function addDays(date: Date, days: number) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

function formatTime(time: string) {
  return new Date(time).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Schedule() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [shifts, setShifts] = useState<Shift[]>([])

  const [weekStart, setWeekStart] = useState(
    () => getMonday(new Date())
  )

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    Promise.all([getEmployees(), getShifts()])
      .then(([employeeData, shiftData]) => {
        if (!active) return

        setEmployees(employeeData)
        setShifts(shiftData)
      })
      .catch(() => {
        if (active) {
          setError('Unable to load schedule. Check your backend.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const weekDays = Array.from(
    { length: 7 },
    (_, index) => addDays(weekStart, index)
  )

  const weekEnd = addDays(weekStart, 7)

  const weeklyShifts = shifts.filter((shift) => {
    const start = new Date(shift.startTime)

    return (
      shift.status !== 'CANCELLED' &&
      start >= weekStart &&
      start < weekEnd
    )
  })

  function getEmployeeShifts(employeeId: number) {
    return weeklyShifts.filter(
      (shift) => shift.employee.id === employeeId
    )
  }

  function calculateHours(employeeShifts: Shift[]) {
    return employeeShifts.reduce((total, shift) => {
      const start = new Date(shift.startTime).getTime()
      const end = new Date(shift.endTime).getTime()

      return total + (end - start) / 3600000
    }, 0)
  }

  function isToday(date: Date) {
    return date.toDateString() === new Date().toDateString()
  }

  const buttonStyle = `
    rounded-xl border border-(--border)
    bg-(--surface) p-3 transition
    hover:border-brand hover:text-brand
  `

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Schedule
        </h1>

        <p className="mt-1 text-(--secondary)">
          Manage your team's weekly schedule.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">

        <button
          className={buttonStyle}
          aria-label="Previous week"
          onClick={() => setWeekStart(addDays(weekStart, -7))}
        >
          <ChevronLeft size={20} />
        </button>

        <h2 className="text-xl font-semibold">
          {formatDate(weekStart)} – {formatDate(weekDays[6])}
        </h2>

        <button
          className={buttonStyle}
          aria-label="Next week"
          onClick={() => setWeekStart(addDays(weekStart, 7))}
        >
          <ChevronRight size={20} />
        </button>

        <button
          className={`${buttonStyle} px-5 font-medium`}
          onClick={() => setWeekStart(getMonday(new Date()))}
        >
          Today
        </button>

      </div>

      {error && (
        <div className="rounded-xl bg-red-500/10 p-4 text-red-500">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-(--secondary)">
          Loading schedule...
        </p>
      ) : !error && (

        <div className="overflow-x-auto rounded-2xl
                        border border-(--border)
                        bg-(--surface)">

          <table className="w-full min-w-[1350px]
                            border-separate border-spacing-0">

            <thead>
              <tr className="bg-black/5 dark:bg-white/5">

                <th className="sticky left-0 z-10 min-w-[210px]
                               border-r border-b border-(--border)
                               bg-(--surface) px-5 py-5 text-left">
                  Employee
                </th>

                <th className="border-r border-b
                               border-(--border) px-4">
                  Shifts
                </th>

                {weekDays.map((day) => (
                  <th
                    key={day.toDateString()}
                    className={`min-w-[140px] border-r border-b
                                border-(--border) px-2 py-5
                                ${isToday(day)
                                  ? 'bg-brand/10 text-brand'
                                  : ''
                                }`}
                  >
                    {day.toLocaleDateString('en-US', {
                      weekday: 'short',
                      day: 'numeric',
                    })}
                  </th>
                ))}

                <th className="border-b border-(--border) px-5">
                  Hours
                </th>

              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => {
                const employeeShifts =
                  getEmployeeShifts(employee.id)

                const hours = calculateHours(employeeShifts)

                return (
                  <tr
                    key={employee.id}
                    className="transition hover:bg-gray-500/5"
                  >

                    <td className="sticky left-0 z-10
                                   border-r border-b border-(--border)
                                   bg-(--surface) px-4 py-5">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0
                                        items-center justify-center
                                        rounded-full bg-brand/15
                                        text-sm font-bold text-brand">
                          {employee.firstName.charAt(0)}
                          {employee.lastName.charAt(0)}
                        </div>

                        <div>
                          <p className="whitespace-nowrap
                                        font-semibold">
                            {employee.firstName} {employee.lastName}
                          </p>

                          <p className="text-sm text-(--secondary)">
                            {employee.role === 'MANAGER'
                              ? 'Manager'
                              : 'Employee'}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="border-r border-b
                                   border-(--border)
                                   text-center font-medium">
                      {employeeShifts.length}
                    </td>

                    {weekDays.map((day) => {
                      const dailyShifts = employeeShifts
                        .filter((shift) =>
                          new Date(shift.startTime).toDateString()
                          === day.toDateString()
                        )
                        .sort((a, b) =>
                          Date.parse(a.startTime) -
                          Date.parse(b.startTime)
                        )

                      return (
                        <td
                          key={day.toDateString()}
                          className={`border-r border-b
                                      border-(--border) p-2
                                      ${isToday(day)
                                        ? 'bg-brand/5'
                                        : ''
                                      }`}
                        >
                          <div className="flex flex-col gap-2">

                            {dailyShifts.length === 0 ? (
                              <span className="text-center
                                               text-(--secondary)">
                                —
                              </span>
                            ) : (
                              dailyShifts.map((shift) => (
                                <div
                                  key={shift.id}
                                  className="rounded-lg
                                             border-l-4 border-brand
                                             bg-brand/15 px-2 py-3
                                             text-center text-xs
                                             font-semibold
                                             text-red-700
                                             dark:text-red-200"
                                >
                                  {formatTime(shift.startTime)}
                                  {' – '}
                                  {formatTime(shift.endTime)}
                                </div>
                              ))
                            )}

                          </div>
                        </td>
                      )
                    })}

                    <td className="border-b border-(--border)
                                   px-4 text-center font-bold">
                      {Number(hours.toFixed(2))}h
                    </td>

                  </tr>
                )
              })}
            </tbody>

          </table>

          {employees.length === 0 && (
            <p className="p-8 text-center text-(--secondary)">
              No employees found.
            </p>
          )}

        </div>
      )}

      {!loading && !error && (
        <div className="flex flex-wrap gap-8 rounded-xl
                        border border-(--border)
                        bg-(--surface) px-6 py-4">

          <div>
            <p className="text-sm text-(--secondary)">
              Team Members
            </p>
            <p className="text-xl font-bold">
              {employees.length}
            </p>
          </div>

          <div>
            <p className="text-sm text-(--secondary)">
              Total Shifts
            </p>
            <p className="text-xl font-bold">
              {weeklyShifts.length}
            </p>
          </div>

          <div>
            <p className="text-sm text-(--secondary)">
              Scheduled Hours
            </p>
            <p className="text-xl font-bold">
              {Number(calculateHours(weeklyShifts).toFixed(2))}h
            </p>
          </div>

        </div>
      )}

    </div>
  )
}