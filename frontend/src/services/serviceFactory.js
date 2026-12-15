import api from './api'

const clean = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined && value !== 'all',
    ),
  )

const asList = (payload) => (Array.isArray(payload) ? payload : (payload?.data ?? []))

/**
 * Har bir modul uchun bir xil CRUD funksiyalarini yaratadi.
 * Backend javobi massiv bo'lsa ham, { data: [] } bo'lsa ham ishlaydi.
 */
export const createCrud = (resource) => ({
  async getAll(params = {}) {
    const { data } = await api.get(resource, { params: clean(params) })
    return asList(data)
  },

  async getById(id) {
    const { data } = await api.get(`${resource}/${id}`)
    return data
  },

  async create(payload) {
    const { data } = await api.post(resource, payload)
    return data
  },

  async update(id, payload) {
    const { data } = await api.put(`${resource}/${id}`, payload)
    return data
  },

  async remove(id) {
    const { data } = await api.delete(`${resource}/${id}`)
    return data
  },
})
