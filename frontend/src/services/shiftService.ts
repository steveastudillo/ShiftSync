import type { Shift } from '../types/Shift'

const API_URL = '/api/v1/shifts'

export async function getShifts(): Promise<Shift[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Unable to load shifts.')
  }

  return response.json()
}