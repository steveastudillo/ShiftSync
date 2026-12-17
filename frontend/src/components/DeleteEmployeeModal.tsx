import { useEffect, useRef, useState } from 'react'
import { TriangleAlert, Trash2, X } from 'lucide-react'
import type { Employee } from '../types/Employee'
import { deleteEmployee } from '../services/employeeService'

interface Props {
  employee: Employee
  onClose: () => void
  onDeleted: (id: number) => void
}

export default function DeleteEmployeeModal({employee,onClose,onDeleted,}: Props) {
    const [confirmation, setConfirmation] = useState('')
    const [deleting, setDeleting] = useState(false)
    const [error, setError] = useState('')
    const dialogRef = useRef<HTMLDialogElement>(null)
    const isConfirmed = confirmation === 'CONFIRM'
    useEffect(() => {
        const dialog = dialogRef.current
    dialog?.showModal()

    return () => {
      dialog?.close()
    }
  }, [])

  async function handleDelete() {
    if (!isConfirmed || deleting) return
    setDeleting(true)
    setError('')
    try {
      await deleteEmployee(employee.id)
      onDeleted(employee.id)
    } catch {
      setError('Unable to delete this employee. Check for assigned shifts.')
      setDeleting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-title"
      onCancel={(event) => {
        event.preventDefault()
        if (!deleting) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md
                 rounded-2xl border border-(--border)
                 bg-(--surface) p-7 text-(--text)
                 shadow-2xl backdrop:bg-black/70
                 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-start justify-between">

        <div
          className="flex h-14 w-14 items-center justify-center
                     rounded-full bg-red-500/15"
        >
          <TriangleAlert size={29} className="text-red-500" />
        </div>

        <button
          onClick={onClose}
          disabled={deleting}
          aria-label="Close"
          className="rounded-lg p-2 text-(--secondary)
                     transition hover:bg-red-500/10
                     hover:text-red-500"
        >
          <X size={22} />
        </button>

      </div>

      <h2
        id="delete-title"
        className="mt-5 text-2xl font-bold"
      >
        Delete Employee?
      </h2>

      <p className="mt-2 text-sm leading-6 text-(--secondary)">
        Are you sure you want to permanently remove
        this employee from ShiftSync?
      </p>

      <div
        className="my-5 flex items-center gap-4 rounded-xl
                   border border-(--border)
                   bg-(--background) p-4"
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center
                     justify-center rounded-full
                     bg-brand/15 font-bold text-brand"
        >
          {employee.firstName.charAt(0)}
          {employee.lastName.charAt(0)}
        </div>

        <div className="min-w-0">
          <p className="font-semibold">
            {employee.firstName} {employee.lastName}
          </p>

          <p className="break-all text-sm text-(--secondary)">
            {employee.email}
          </p>
        </div>
      </div>

      <div
        className="mb-5 rounded-xl border border-red-500/20
                   bg-red-500/10 p-4"
      >
        <p className="text-sm font-semibold
                      text-red-700 dark:text-red-400">
          This action cannot be undone.
        </p>
      </div>

      <label
        htmlFor="delete-confirmation"
        className="mb-2 block text-sm"
      >
        Type <span className="font-bold text-red-500">
          CONFIRM
        </span> to continue.
      </label>

      <input
        id="delete-confirmation"
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder="CONFIRM"
        value={confirmation}
        disabled={deleting}
        onChange={(e) => setConfirmation(e.target.value)}
        className={`w-full rounded-xl border
                    bg-(--background) px-4 py-3
                    outline-none transition
                    ${isConfirmed
                      ? 'border-green-500'
                      : 'border-(--border) focus:border-brand'
                    }`}
      />

      {error && (
        <p
          role="alert"
          className="mt-4 text-sm text-red-500"
        >
          {error}
        </p>
      )}

      <div className="mt-7 flex justify-end gap-3">

        <button
          onClick={onClose}
          disabled={deleting}
          className="rounded-xl border border-(--border)
                     px-5 py-3 font-medium transition
                     hover:bg-gray-500/10"
        >
          Cancel
        </button>

        <button
          onClick={handleDelete}
          disabled={!isConfirmed || deleting}
          className="flex items-center gap-2 rounded-xl
                     bg-brand px-5 py-3 font-semibold
                     text-white transition
                     enabled:hover:bg-brand-hover
                     disabled:cursor-not-allowed
                     disabled:opacity-30"
        >
          <Trash2 size={18} />

          {deleting ? 'Deleting...' : 'Delete Employee'}
        </button>

      </div>
    </dialog>
  )
}