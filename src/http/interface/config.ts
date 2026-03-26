import type { AxiosRequestConfig } from 'axios'

/** 自定义请求配置（扩展 AxiosRequestConfig） */
export interface RequestConfig extends AxiosRequestConfig {
  /** 是否显示 loading */
  loading?: boolean
  /** 是否显示成功消息 */
  showSuccess?: boolean
  /** 成功消息 */
  successMsg?: string
  /** 错误消息 */
  errorMsg?: string
  /** 是否忽略响应拦截器错误 */
  ignoreResponseInterceptorError?: boolean
}
