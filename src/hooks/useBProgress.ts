/*
 * @Author: Xujianchen
 * @Date: 2026-01-26 15:59:28
<<<<<<< HEAD
 * @LastEditTime: 2026-02-09 18:13:06
=======
 * @LastEditTime: 2026-01-26 16:51:16
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
 * @LastEditors: Xujianchen
 * @Description: 进度条
 */
import { BProgress } from '@bprogress/core'
<<<<<<< HEAD
import { isFunc } from '@/utils/type'
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425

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

<<<<<<< HEAD
    if (isFunc(value)) {
=======
    if (typeof value === 'function') {
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
