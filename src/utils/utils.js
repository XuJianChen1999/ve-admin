/*
 * @Author: Xujianchen
 * @Date: 2024-06-22 15:05:22
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-22 15:06:22
 * @Description:
 */
// 判断用户是否开启了动画减弱功能
export function isPrefersReducedMotion() {
  if (window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion)').matches === true
  }
  return false
}

// 转驼峰式命名
export function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase())
}
