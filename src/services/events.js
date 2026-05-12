import { api } from './api'

export async function fetchEvents({ q } = {}) {
  const { data } = await api.get('/events', { params: q ? { q } : {} })
  return data
}

export async function fetchEvent(eventId) {
  const { data } = await api.get(`/events/${eventId}`)
  return data
}

export async function createEvent(payload) {
  const { data } = await api.post('/events', payload)
  return data
}

export async function updateEvent(eventId, payload) {
  const { data } = await api.put(`/events/${eventId}`, payload)
  return data
}

export async function deleteEvent(eventId) {
  const { data } = await api.delete(`/events/${eventId}`)
  return data
}

export async function registerForEvent(eventId) {
  const { data } = await api.post(`/events/${eventId}/register`)
  return data
}

export async function myRegistrations() {
  const { data } = await api.get('/registrations/me')
  return data
}

export async function adminDashboard() {
  const { data } = await api.get('/dashboard/admin')
  return data
}

export async function studentDashboard() {
  const { data } = await api.get('/dashboard/student')
  return data
}

