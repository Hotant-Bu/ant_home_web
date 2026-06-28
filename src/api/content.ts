import request from '@/utils/request'
import type { Content, PaginationParams, PaginatedResponse } from '@/types'

export const getContentList = async (params: PaginationParams): Promise<PaginatedResponse<Content>> => {
  return request.get('/content', { params })
}

export const getContentById = async (id: string): Promise<Content> => {
  return request.get(`/content/${id}`)
}

export const createContent = async (data: Partial<Content>): Promise<Content> => {
  return request.post('/content', data)
}

export const updateContent = async (id: string, data: Partial<Content>): Promise<Content> => {
  return request.put(`/content/${id}`, data)
}

export const deleteContent = async (id: string): Promise<void> => {
  return request.delete(`/content/${id}`)
}
