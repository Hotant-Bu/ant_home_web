import axios from 'axios'
// import { message } from 'antd'
import { useAuthStore } from '@/store/authStore'
import {ApiResponse} from "@/types";

const request = axios.create({
  // baseURL: 'http://localhost:8080/api',
  // baseURL: '/api',
  baseURL: '',
  timeout: 10000,
})

request.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  (response) => {
/*
    const { code, message: msg, data } = response.data
    if (code === 200) {
      return data
    } else {
      message.error(msg || '请求失败')
      return Promise.reject(new Error(msg || '请求失败'))
    }
*/

      const res = response.data as ApiResponse<any>
      if (res.success){
          // 直接返回data部分
          return res.data
      }else{
          console.log(res.message || '请求失败')
          return Promise.reject(new Error(res.message))
      }
  },

  (error) => {
/*
    if (error.response?.status === 401) {
      message.error('登录已过期，请重新登录')
      useAuthStore.getState().logout()
      window.location.href = '/login'
    } else {
      message.error(error.message || '网络错误')
    }
*/
    return Promise.reject(error)
  }
)

export default request
