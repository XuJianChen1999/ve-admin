/*
 * @Author: Xujianchen
 * @Date: 2026-02-05 08:54:25
 * @LastEditTime: 2026-02-05 09:37:07
 * @LastEditors: Xujianchen
 * @Description: 长按指令
 */
import type { Directive } from 'vue'
import { isFunc } from '@/utils/type'
import { rafTimeout } from '@/utils/utils'

const vLongpress: Directive = {
  mounted(el, binding) {
    if (!isFunc(binding.value)) {
      throw new Error('binding.value must be a function, like: v-longpress="handleLongPress"')
    }

    // 默认两秒后执行
    const longPressDuration = binding.arg || 2000
    let cancelDelay: (() => void) | null = null

    const start = (e: MouseEvent | TouchEvent) => {
      // 只有鼠标事件需要判断右键
      if ('button' in e && e.button !== 0) return

      if (!cancelDelay) {
        cancelDelay = rafTimeout(() => {
          handler(e)
          cancelDelay = null
        }, +longPressDuration)
      }
    }

    const cancel = () => {
      if (cancelDelay) {
        cancelDelay()
        cancelDelay = null
      }
    }

    const handler = (e: MouseEvent | TouchEvent) => {
      binding.value(e)
    }

    el.addEventListener('mousedown', start)
    el.addEventListener('touchstart', start, { passive: true })

    const stopEvents = ['click', 'mouseup', 'touchend', 'touchcancel', 'mouseout']
    stopEvents.forEach((event) => el.addEventListener(event, cancel))

    el._longpress_cleanup = () => {
      el.removeEventListener('mousedown', start)
      el.removeEventListener('touchstart', start)
      stopEvents.forEach((event) => el.removeEventListener(event, cancel))
      cancel()
    }
  },
  beforeUnmount(el) {
    el._longpress_cleanup?.()
  },
}

export default vLongpress
