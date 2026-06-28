import request from '@/utils/request'
import type { DashboardStats } from '@/types'

export const getDashboardStats = async (): Promise<DashboardStats> => {
  return request.get('/dashboard/stats')
}
