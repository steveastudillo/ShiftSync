import { useEffect, useState } from 'react'

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Users,
} from 'lucide-react'

import type { Employee } from '../types/Employee'

import { getEmployees } from '../services/employeeService'

import DeleteEmployeeModal from '../components/DeleteEmployeeModal'

import EmployeeModal from '../components/EmployeeModal'

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null)

  useEffect(() => {
    let active = true

    getEmployees()
      .then((data) => {
        if (active) setEmployees(data)
      })
      .catch(() => {
        if (active) {
          setError('Unable to load employees. Check your backend.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredEmployees = employees
    .filter((employee) => {
      const fullName =
        `${employee.firstName} ${employee.lastName}`.toLowerCase()

      const query = search.trim().toLowerCase()

      const matchesSearch =
        fullName.includes(query) ||
        employee.email.toLowerCase().includes(query)

      const matchesRole =
        roleFilter === 'ALL' || employee.role === roleFilter

      return matchesSearch && matchesRole
    })
    .sort((a, b) =>
      a.firstName.localeCompare(b.firstName)
    )

  function handleSaved(saved: Employee) {
    setEmployees((current) => {
      const exists = current.some((e) => e.id === saved.id)

      return exists
        ? current.map((e) => e.id === saved.id ? saved : e)
        : [...current, saved]
    })

    setModalOpen(false)
    setSelectedEmployee(null)
    setError('')
  }

  function handleDeleted(id: number) {
  setEmployees((current) =>
    current.filter((employee) => employee.id !== id)
  )

  setEmployeeToDelete(null)
  setError('')
}
  return (
    <div className="space-y-6">

      <div className="flex flex-wrap items-center
                      justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            My Team
          </h1>

          <p className="mt-1 text-(--secondary)">
            {employees.length} team members
          </p>
        </div>

        <button
          disabled={loading}
          onClick={() => {
            setSelectedEmployee(null)
            setModalOpen(true)
          }}
          className="flex items-center gap-2 rounded-xl
                     bg-brand px-5 py-3 font-semibold text-white
                     transition hover:bg-brand-hover
                     disabled:opacity-50"
        >
          <Plus size={20} />
          Add Employee
        </button>
      </div>

      <div className="flex flex-wrap gap-4">

        <div className="relative min-w-48 flex-1">
          <Search
            size={20}
            className="absolute top-1/2 left-4
                       -translate-y-1/2 text-(--secondary)"
          />

          <input
            placeholder="Search employees..."
            aria-label="Search employees"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-(--border)
                       bg-(--surface) py-3 pr-4 pl-12
                       outline-none transition focus:border-brand"
          />
        </div>

        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-xl border border-(--border)
                     bg-(--surface) px-5 py-3 outline-none
                     focus:border-brand"
        >
          <option value="ALL">All Roles</option>
          <option value="MANAGER">Managers</option>
          <option value="EMPLOYEE">Employees</option>
        </select>
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-red-500/10
                                     p-4 text-red-500">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl
                      border border-(--border) bg-(--surface)">

        <table className="w-full min-w-[600px] text-left">

          <thead className="border-b border-(--border)
                            bg-black/5 dark:bg-white/5">
            <tr>
              <th className="px-6 py-4 font-semibold">
                Employee
              </th>

              <th className="px-6 py-4 font-semibold">
                Email Address
              </th>

              <th className="px-6 py-4 text-right font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((employee) => (
              <tr
                key={employee.id}
                className="border-b border-(--border)
                           transition last:border-0
                           hover:bg-gray-500/5"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0
                                    items-center justify-center
                                    rounded-full bg-brand/15
                                    font-bold text-brand">
                      {employee.firstName.charAt(0)}
                      {employee.lastName.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold">
                        {employee.firstName} {employee.lastName}
                      </p>

                      <p className="mt-0.5 text-sm text-(--secondary)">
                        {employee.role === 'MANAGER'
                          ? 'Manager'
                          : 'Employee'}
                      </p>
                    </div>

                  </div>
                </td>

                <td className="px-6 py-4 text-(--secondary)">
                  {employee.email}
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">

                    <button
                      title="Edit employee"
                      aria-label={`Edit ${employee.firstName}`}
                      onClick={() => {
                        setSelectedEmployee(employee)
                        setModalOpen(true)
                      }}
                      className="rounded-lg p-3 transition
                                 hover:bg-gray-500/10"
                    >
                      <Pencil size={19} />
                    </button>

                    <button
                      title="Delete employee"
                      aria-label={`Delete ${employee.firstName}`}
                      onClick={() => setEmployeeToDelete(employee)}
                      className="rounded-lg p-3 text-red-500
                                 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && (
          <p className="p-10 text-center text-(--secondary)">
            Loading employees...
          </p>
        )}

        {!loading && !error && filteredEmployees.length === 0 && (
          <div className="flex flex-col items-center
                          gap-3 p-12 text-(--secondary)">
            <Users size={40} />
            <p>No employees found.</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <EmployeeModal
          employee={selectedEmployee}
          onClose={() => setModalOpen(false)}
          onSaved={handleSaved}
        />
      )}
      {employeeToDelete && (
        <DeleteEmployeeModal
          employee={employeeToDelete}
          onClose={() => setEmployeeToDelete(null)}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  )
  
}