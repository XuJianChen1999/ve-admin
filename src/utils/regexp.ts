/*
 * @Author: Xujianchen
 * @Date: 2026-01-21 22:02:56
 * @LastEditTime: 2026-02-12 16:23:58
 * @LastEditors: Xujianchen
 * @Description:
 */
// 是否是移动端设备
export const isMobileDevice = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
}

// 是否是16进制颜色值
export const isHexColor = (color: string): boolean => {
  const reg = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
  return reg.test(color)
}

// 时间字符串是否是'YYYY-MM-DD'格式
export const isYMDFormat = (dateStr: string): boolean => {
  const regex = /^\d{4}-\d{2}-\d{2}$/
  return regex.test(dateStr)
}

// 是否是ios safari浏览器
export const isIosSafari = (): boolean => {
  const userAgent = window.navigator.userAgent
  const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !!(window as any).MSStream
  const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent)

  return isIOS && isSafari
}

// 是否是合法的excel文件
export const isExcel = (name: string): boolean => {
  return /\.(xlsx|xls|csv)$/.test(name)
}
