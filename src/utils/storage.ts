import { STORAGE_TOKEN, STORAGE_USER_INFO } from '@/constant/storage'
import { isObject, isArray } from '@/utils/type'
import type { UserInfo } from '@/stores/interface/user'

type StorageType = 'localStorage' | 'sessionStorage'

/**
 * @description: 设置缓存
 * @param {StorageType} key 缓存键
 * @param {*} value 缓存值
 * @param {string} type 缓存类型，localStorage或sessionStorage
 */
export const setStorage = (key: string, value: any, type: StorageType = 'localStorage') => {
  if (!key) return
  if (isObject(value) || isArray(value)) {
    value = JSON.stringify(value)
  }

  window[type].setItem(key, value)
}

/**
 * @description: 获取缓存
 * @param {string} key 缓存键
 * @param {StorageType} type 缓存类型，localStorage或sessionStorage
 * @param {*} initValue 初始化值，如果缓存不存在则返回此值
 * @return {*} 缓存值
 */
export const getStorage = (key: string, type: StorageType = 'localStorage', initValue = null) => {
  if (!key) return
  let data: any = window[type].getItem(key)
  try {
    return JSON.parse(data)
  } catch (error) {
    console.error(error)
    return data || initValue
  }
}

/**
 * @description: 移除单个缓存值
 * @param {string} key 缓存键
 * @param {StorageType} type 缓存类型，localStorage或sessionStorage
 */
export const removeItem = (key: string, type: StorageType = 'localStorage') => {
  if (!key) return
  window[type].removeItem(key)
}

// token
export const setToken = (value: string | null) => setStorage(STORAGE_TOKEN, value)
export const getToken = (): string | null => getStorage(STORAGE_TOKEN)
export const removeToken = () => removeItem(STORAGE_TOKEN)

// userInfo
export const setUser = (value: UserInfo | Record<string, any> | null) =>
  setStorage(STORAGE_USER_INFO, value)
export const getUser = (): UserInfo | Record<string, unknown> | null =>
  getStorage(STORAGE_USER_INFO)
export const removeUser = () => removeItem(STORAGE_USER_INFO)
