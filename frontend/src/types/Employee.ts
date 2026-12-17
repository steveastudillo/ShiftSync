export interface Employee {
  id: number
  firstName: string
  lastName: string
  email: string
  role: 'MANAGER' | 'EMPLOYEE'
  createdAt: string | null
}

export type EmployeeRequest = Omit<Employee, 'id' | 'createdAt'>