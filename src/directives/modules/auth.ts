/*
 * @Author: Xujianchen
 * @Date: 2026-02-13 09:45:10
 * @LastEditTime: 2026-04-01 21:26:40
 * @LastEditors: Xujianchen
 * @Description: 权限指令
 */
import type { Directive } from 'vue'
import { isArray, isObject } from '@/utils/type'
import { useAuthStore } from '@/stores/modules/auth'

type AuthBindingValue =
  | string[] // 简写模式：['sys:user:add']
  | {
      // 对象模式：{ value: ['sys:user:add'], disabled: true }
      value: string[]
      disabled?: boolean
    }

interface AuthElement extends HTMLElement {
  _authClickInterceptor?: (e: Event) => void
}

const checkPermission = (value: string[]) => {
  const authStore = useAuthStore()
  const permissions = authStore.permissions || []
  if (permissions.includes('*')) return true

  return permissions.some((permission) => value.includes(permission))
}

const preventClick = (e: Event) => {
  e.stopPropagation()
  e.preventDefault()
  e.stopImmediatePropagation()
}

const vAuth: Directive = {
  mounted(el: AuthElement, binding: DirectiveBinding<AuthBindingValue>) {
    const { value } = binding
    let permissions: string[] = []
    let disabledMode = false

    // v-auth="['sys:add']"
    if (isArray(value)) {
      permissions = value
    } else if (isObject(value) && value.value) {
      // v-auth="{ value: ['sys:add'], disabled: true }"
      permissions = value.value
      disabledMode = value.disabled || false
    } else {
      throw new Error('v-auth 值格式错误，请检查！')
    }

    // 校验权限
    if (permissions.length > 0) {
      const hasPermission = checkPermission(permissions)
      if (!hasPermission) {
        if (disabledMode) {
          el.setAttribute('disabled', 'true')
          el.setAttribute('title', '暂无权限')
          el.classList.add('is-disabled')
          el.classList.add('disabled-auth')
          el.style.cursor = 'not-allowed !important'
          el._authClickInterceptor = preventClick
          el.addEventListener('click', el._authClickInterceptor, true)
        } else {
          el.parentNode && el.parentNode.removeChild(el)
        }
      }
    }
  },
  unmounted(el: AuthElement) {
    if (el._authClickInterceptor) {
      el.removeEventListener('click', el._authClickInterceptor, true)
      delete el._authClickInterceptor
    }
  },
}

export default vAuth
