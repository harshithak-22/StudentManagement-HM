import axios from 'axios'
import { API_BASE_URL } from './config.js'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

function mapAxiosError(error) {
  if (error.response?.data?.error) {
    return new Error(error.response.data.error)
  }
  if (error.response?.data?.message) {
    return new Error(error.response.data.message)
  }
  return new Error(error.message || 'Unable to communicate with the student API.')
}

export async function getStudents() {
  try {
    const response = await apiClient.get('/students')
    return response.data
  } catch (error) {
    throw mapAxiosError(error)
  }
}

export async function createStudent(student) {
  try {
    const response = await apiClient.post('/students', student)
    return response.data
  } catch (error) {
    throw mapAxiosError(error)
  }
}

export async function updateStudent(id, student) {
  try {
    const response = await apiClient.put(`/students/${id}`, student)
    return response.data
  } catch (error) {
    throw mapAxiosError(error)
  }
}

export async function deleteStudent(id) {
  try {
    const response = await apiClient.delete(`/students/${id}`)
    return response.data
  } catch (error) {
    throw mapAxiosError(error)
  }
}
