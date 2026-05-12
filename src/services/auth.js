import { api } from './api'

export async function studentRegister(payload) {
  const { data } = await api.post('/students/register', payload)
  return data
}

export async function studentLogin(payload) {
  const { data } = await api.post('/students/login', payload)
  return data
}

export async function adminLogin(payload) {
  const { data } = await api.post('/admin/login', payload)
  return data
}

