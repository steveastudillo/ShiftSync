import type { Employee } from './Employee'

export interface Shift {
  id: number
  employee: Employee
  startTime: string
  endTime: string
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
  notes: string | null
  createdAt: string | null
}