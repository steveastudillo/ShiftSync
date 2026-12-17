import type { Employee, EmployeeRequest } from '../types/Employee'

const API_URL = '/api/v1/employees'

async function checkResponse(response: Response) {
  if (response.ok) return

  switch (response.status) {
    case 400:
      throw new Error('Please check your employee information.')
    case 404:
      throw new Error('Employee not found.')
    case 409:
      throw new Error('Email already exists or a record conflicts.')
    default:
      throw new Error('Unable to complete the request.')
  }
}

export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(API_URL)

  await checkResponse(response)

  return response.json()
}

export async function createEmployee(
  employee: EmployeeRequest
): Promise<Employee> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employee),
  })

  await checkResponse(response)

  return response.json()
}

export async function updateEmployee(
  id: number,
  employee: EmployeeRequest
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employee),
  })

  await checkResponse(response)

  return response.json()
}

export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  await checkResponse(response)
}