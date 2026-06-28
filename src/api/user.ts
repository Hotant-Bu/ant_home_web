import request from '@/utils/request'
import type { User, PaginationParams, PaginatedResponse } from '@/types'

export const getUserList = async (params: PaginationParams): Promise<PaginatedResponse<User>> => {
  return request.get('/users', { params })
}

export const getUserById = async (id: string): Promise<User> => {
  return request.get(`/users/${id}`)
}

export const createUser = async (data: Partial<User>): Promise<User> => {
  return request.post('/users', data)
}

export const updateUser = async (id: string, data: Partial<User>): Promise<User> => {
  return request.put(`/users/${id}`, data)
}

export const deleteUser = async (id: string): Promise<void> => {
  return request.delete(`/users/${id}`)
}
