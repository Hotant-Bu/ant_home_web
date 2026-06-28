import request from '@/utils/request'
import type { Company } from '@/types'

export const getCompanyInfo = async (): Promise<Company> => {
  return request.get('/company')
}

export const updateCompanyInfo = async (data: Partial<Company>): Promise<Company> => {
  return request.put('/company', data)
}
