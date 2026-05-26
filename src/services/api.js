import axios from 'axios'

const api = axios.create({
  baseURL: 'http://35.178.111.40:8000',
})

export const getUsers = (params = {}) => api.get('/users', { params })
export const getUser = (id) => api.get(`/users/${id}`)
export const createUser = (data) => api.post('/users', data)
export const updateUser = (id, data) => api.patch(`/users/${id}`, data)
export const deleteUser = (id) => api.delete(`/users/${id}`)