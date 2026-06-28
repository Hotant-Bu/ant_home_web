import request from '@/utils/request'
import type { LoginRequest, LoginResponse } from '@/types'

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  return request.post('/auth/login', data)
}

export const logout = async (): Promise<void> => {
  return request.post('/auth/logout')
}
