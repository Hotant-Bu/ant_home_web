import request from '@/utils/request'
// import type { ProjectCase } from '@/types'
import type {ProjectsSummary} from '@/types'

/*
export const getProjectCases = async (): Promise<ProjectCase[]> => {
  return request.get('/api/projects')
}
*/

export const getProjectCases = async () => {
  return request.get<never, ProjectsSummary[]>('/api/projects')
}



