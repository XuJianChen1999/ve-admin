/*
 * @Author: Xujianchen
 * @Date: 2026-02-04 18:13:38
 * @LastEditTime: 2026-02-05 08:43:24
 * @LastEditors: Xujianchen
 * @Description: 复制指令
 */
import { ElMessage } from 'element-plus'
import { copyToClipboard } from '@/utils/utils'
import type { Directive } from 'vue'

interface CopyElement extends HTMLElement {
  copyData: any
  _copyHandler?: EventListener
}

const handler = async function (el: CopyElement) {
  try {
    await copyToClipboard(el.copyData)
    ElMessage.success('复制成功')
  } catch (error) {
    ElMessage.error('复制失败')
    console.error(error)
  }
}

const vCopy: Directive<CopyElement> = {
  mounted(el, binding) {
    el.copyData = binding.value
    // eventName: click | dbclick
    const eventName = (binding.arg || 'click') as string
    el._copyHandler = () => handler(el)
    el.addEventListener(eventName, el._copyHandler)
  },
  updated(el, binding) {
    el.copyData = binding.value
  },
  beforeUnmount(el, binding) {
    const eventName = (binding.arg || 'click') as string
    if (el._copyHandler) {
      el.removeEventListener(eventName, el._copyHandler)
    }
  },
}

export default vCopy
