// 从 VITE_PROXY 环境变量中解析出代理前缀，如 [['/api', 'https://...']] -> '/api'
const VITE_PROXY = import.meta.env.VITE_PROXY as string

export const BASE_URL = JSON.parse(VITE_PROXY.replace(/'/g, '"'))[0][0]

export const TIMEOUT = 25000

export const HEADERS = {
  'Content-Type': 'application/json',
}
