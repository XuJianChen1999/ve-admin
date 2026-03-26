/*
 * @Author: Xujianchen
 * @Date: 2026-03-26 11:00:44
 * @LastEditTime: 2026-03-26 11:05:36
 * @LastEditors: Xujianchen
 * @Description: 拦截器
 */
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import { addPending, removePending } from '@/http/helper/httpCancel'
import { checkStatus } from '@/http/helper/checkStatus'
import userStore from '@/stores/modules/user'
import axios from 'axios'
import type { Result } from '@/http/interface/response'
import type { RequestConfig } from '@/http/interface/config'

// 请求拦截器
export const setupRequestInterceptor = (instance: AxiosInstance): void => {
  instance.interceptors.request.use(
    (config) => {
      addPending(config)

      const { token } = storeToRefs(userStore())
      if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`
      }

      return config
    },
    (error) => Promise.reject(error)
  )
}

// 响应拦截器
export const setupResponseInterceptor = (instance: AxiosInstance): void => {
  instance.interceptors.response.use(
    (response: AxiosResponse<Result>) => {
      removePending(response.config)

      const { data } = response
      const requestConfig = response.config as AxiosRequestConfig & RequestConfig

      if (data.code !== 200) {
        if (requestConfig.ignoreResponseInterceptorError) {
          return response
        }
        ElMessage.error(data.message || '请求失败')
        return Promise.reject(data)
      }

      if (requestConfig.showSuccess && data.message) {
        ElMessage.success(data.message)
      }

      return response
    },
    (error) => {
      if (axios.isCancel(error)) {
        console.warn('请求已取消')
        return Promise.reject(error)
      }

      const { response } = error
      const requestConfig = error.config as AxiosRequestConfig & RequestConfig
      let message = '网络错误，请稍后重试'
      if (response) {
        message = checkStatus(response.status)
      }

      ElMessage.error(requestConfig.errorMsg || message)
      return Promise.reject(error)
    }
  )
}

export const setupInterceptors = (instance: AxiosInstance): void => {
  setupRequestInterceptor(instance)
  setupResponseInterceptor(instance)
}
