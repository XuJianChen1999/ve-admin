export const statusMap: Record<number, string> = {
  400: '请求参数错误',
  401: '登录已过期，请重新登录',
  403: '无权限访问',
  404: '请求地址不存在',
  405: '请求方法不允许',
  408: '请求超时',
  409: '请求冲突',
  422: '请求格式正确但语义错误',
  429: '请求过于频繁，请稍后重试',
  500: '服务器错误',
  502: '网关错误',
  503: '服务暂不可用，请稍后重试',
  504: '网关超时',
}

export const checkStatus = (status: number): string => {
  return statusMap[status] || `请求失败: ${status}`
}
