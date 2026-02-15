/*
 * @Author: Xujianchen
 * @Date: 2026-01-21 22:02:56
 * @LastEditTime: 2026-02-12 17:14:29
 * @LastEditors: Xujianchen
 * @Description: 自动暴露组件实例属性/方法 & 自定义属性/方法
 */
import type { ComponentInternalInstance } from 'vue'

interface ExtendedInstance extends ComponentInternalInstance {
  exposed: Record<string, any> | null
  proxy: (ComponentInternalInstance['proxy'] & { exposed?: any }) | null
}

const useAutoExposed = <T extends Record<string, any>, R extends Record<string, any>>(
  instance: ComponentInternalInstance | null,
  exposed: T | null
): T & R => {
  if (!instance || !exposed) {
    if (!instance) console.warn('useAutoExposed: instance is null')
    return exposed as any
  }

  const proxyExposed = new Proxy(exposed as T & R, {
    get(target, key) {
      // 优先获取自定义属性/方法
      if (Reflect.has(target, key)) {
        return target[key as keyof T]
      }
    },
  })

  const extInst = instance as ExtendedInstance
  extInst.exposed = proxyExposed
  if (extInst.proxy) {
    extInst.proxy.exposed = proxyExposed
  }

  return proxyExposed
}

export default useAutoExposed
