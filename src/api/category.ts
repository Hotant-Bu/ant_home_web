import request from '@/utils/request'
import type { Category } from '@/types'

export const getCategories = async (): Promise<Category[]> => {
  return request.get('/categories')
}

export const getCategoryById = async (id: string): Promise<Category> => {
  return request.get(`/categories/${id}`)
}

export const createCategory = async (data: Partial<Category>): Promise<Category> => {
  return request.post('/categories', data)
}

export const updateCategory = async (id: string, data: Partial<Category>): Promise<Category> => {
  return request.put(`/categories/${id}`, data)
}

export const deleteCategory = async (id: string): Promise<void> => {
  return request.delete(`/categories/${id}`)
}
