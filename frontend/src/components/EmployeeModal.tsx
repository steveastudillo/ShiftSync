import { useState } from 'react'
import type { FormEvent } from 'react'
import { X } from 'lucide-react'

import type { Employee, EmployeeRequest } from '../types/Employee'

import {
  createEmployee,
  updateEmployee,
} from '../services/employeeService'

interface Props {
  employee: Employee | null
  onClose: () => void
  onSaved: (employee: Employee) => void
}

export default function EmployeeModal({
  employee,
  onClose,
  onSaved,
}: Props) {
  const [form, setForm] = useState<EmployeeRequest>({
    firstName: employee?.firstName ?? '',
    lastName: employee?.lastName ?? '',
    email: employee?.email ?? '',
    role: employee?.role ?? 'EMPLOYEE',
  })

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const inputStyle = `
    w-full rounded-xl border border-(--border)
    bg-(--background) px-4 py-3
    outline-none focus:border-brand transition
  `

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    setSaving(true)
    setError('')

    try {
      const data = {
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
      }

      const saved = employee
        ? await updateEmployee(employee.id, data)
        : await createEmployee(data)

      onSaved(saved)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center
                    justify-center bg-black/60 p-4 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto
                   rounded-2xl border border-(--border)
                   bg-(--surface) p-7 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="employee-title" className="text-2xl font-bold">
            {employee ? 'Edit Employee' : 'Add Employee'}
          </h2>

          <button
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="rounded-lg p-2 hover:bg-red-500/10
                       hover:text-brand"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-medium">
                First Name
              </span>

              <input
                required
                maxLength={50}
                placeholder="John"
                className={inputStyle}
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
              />
            </label>

            <label>
              <span className="mb-2 block text-sm font-medium">
                Last Name
              </span>

              <input
                required
                maxLength={50}
                placeholder="Doe"
                className={inputStyle}
                value={form.lastName}
                onChange={(e) =>
                  setForm({ ...form, lastName: e.target.value })
                }
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Email Address
            </span>

            <input
              type="email"
              required
              maxLength={255}
              placeholder="john@example.com"
              className={inputStyle}
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Role
            </span>

            <select
              className={inputStyle}
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value as Employee['role'],
                })
              }
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="MANAGER">Manager</option>
            </select>
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-red-500/10
                                       p-3 text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-(--border)
                         px-5 py-3 hover:bg-gray-500/10"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-brand px-5 py-3
                         font-semibold text-white
                         hover:bg-brand-hover disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : employee
                  ? 'Save Changes'
                  : 'Add Employee'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}