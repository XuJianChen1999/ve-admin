/*
 * @Author: Xujianchen
 * @Date: 2026-02-05 09:11:28
 * @LastEditTime: 2026-02-05 09:46:38
 * @LastEditors: Xujianchen
 * @Description: 防抖指令
 */
import type { Directive, DirectiveBinding } from 'vue'
import { isFunc, isObject } from '@/utils/type'
import { rafTimeout } from '@/utils/utils'

// 定义参数接口
interface DebounceOptions {
  fn: (...args: any[]) => any
  delay?: number
  immediate?: boolean
  event?: string
}

type DebounceValue = ((...args: any[]) => any) | DebounceOptions

// 扩展 Element 类型
interface DebounceElement extends HTMLElement {
  _debouncedHandler?: (...args: any[]) => any
  _eventTriggered?: string
  _cancelTimer?: (() => void) | null
}

const vDebounce: Directive<DebounceElement, DebounceValue> = {
  mounted(el, binding: DirectiveBinding<DebounceValue>) {
    const { value } = binding

    let config: DebounceOptions
    if (isFunc(value)) {
      config = { fn: value }
    } else if (isObject(value) && isFunc(value.fn)) {
      config = value
    } else {
      throw new Error(
        '[v-debounce]: value must be a function or an object { fn, delay, immediate }'
      )
    }

    const { fn, delay = 500, immediate = false, event = 'click' } = config

    const handler = (...args: any[]) => {
      if (immediate) {
        // 立即执行
        const canInvoke = !el._cancelTimer
        el._cancelTimer && el._cancelTimer()

        canInvoke && fn(...args)

        el._cancelTimer = rafTimeout(() => {
          el._cancelTimer = null // 只有 delay 毫秒内没操作，才会重置为 null
        }, delay)
      } else {
        // 延迟执行
        if (el._cancelTimer) {
          el._cancelTimer()
        }

        el._cancelTimer = rafTimeout(() => {
          fn(...args)
          el._cancelTimer = null
        }, delay)
      }
    }

    el._debouncedHandler = handler
    el._eventTriggered = event
    el.addEventListener(event, el._debouncedHandler)
  },

  beforeUnmount(el) {
    if (el._cancelTimer) {
      el._cancelTimer()
      el._cancelTimer = null
    }
    if (el._debouncedHandler && el._eventTriggered) {
      el.removeEventListener(el._eventTriggered, el._debouncedHandler)
      delete el._debouncedHandler
      delete el._eventTriggered
    }
  },
}

export default vDebounce
