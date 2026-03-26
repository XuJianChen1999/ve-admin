import type { AxiosRequestConfig } from 'axios'

// 存储请求标识与取消函数的映射
const pendingMap = new Map<string, () => void>()

// 生成请求唯一标识
const generateRequestKey = (config: AxiosRequestConfig): string => {
  const { method, url, params, data } = config
  return [method?.toUpperCase(), url, JSON.stringify(params), JSON.stringify(data)].join('&')
}

// 是否为重复请求
export const isDuplicate = (config: AxiosRequestConfig): boolean => {
  const key = generateRequestKey(config)
  return pendingMap.has(key)
}

// 添加请求到 pending 队列
export const addPending = (config: AxiosRequestConfig): void => {
  const key = generateRequestKey(config)
  if (pendingMap.has(key)) {
    const cancel = pendingMap.get(key)
    cancel?.()
    pendingMap.delete(key)
  }

  const cancel = () => {
    pendingMap.delete(key)
  }
  pendingMap.set(key, cancel)

  // 将取消函数绑定到 config.signal
  config.signal = new AbortController().signal
}

// 移除请求
export const removePending = (config: AxiosRequestConfig): void => {
  const key = generateRequestKey(config)
  pendingMap.delete(key)
}

// 清除所有 pending 请求
export const clearPending = (): void => {
  Array.from(pendingMap.values()).forEach((cancel) => cancel())
  pendingMap.clear()
}
