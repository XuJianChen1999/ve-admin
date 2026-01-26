/*
 * @Author: Xujianchen
 * @Date: 2026-01-26 15:59:28
 * @LastEditTime: 2026-01-26 16:51:16
 * @LastEditors: Xujianchen
 * @Description: 进度条
 */
import { BProgress } from '@bprogress/core'

let isLoadedStyle = false

const loadStyle = async () => {
  if (!isLoadedStyle) {
    await import('@/assets/styles/bprogress.scss')
    isLoadedStyle = true
  }
}

const bp = new Proxy(BProgress, {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver)

    if (typeof value === 'function') {
      return async (...args: any[]) => {
        const triggerMethods = ['start', 'done', 'set', 'inc', 'reconfigure']
        if (triggerMethods.includes(prop as string)) {
          await loadStyle()
        }

        return value.apply(target, args)
      }
    }
    return value
  },
}) as unknown as typeof BProgress

export default () => bp
