/*
 * @Author: Xujianchen
 * @Date: 2026-03-18
 * @Description: 文字省略+tooltip指令
 */
import type { Directive, DirectiveBinding } from 'vue'
import { h, defineComponent, createApp, type App } from 'vue'
import { ElTooltip } from 'element-plus'

interface TooltipOptions {
  content?: string
  component?: 'tooltip' | 'tippy'
  props?: Record<string, any>
}

interface TooltipElement extends HTMLElement {
  _tippyInstance?: any
  _tippyUnmount?: () => void
  _originalStyle?: string
  _originalHTML?: string
  _tooltipUnmount?: () => void
  _tooltipApp?: App
  _wrapperSpan?: HTMLSpanElement
}

const vTooltip: Directive<TooltipElement> = {
  mounted(el, binding: DirectiveBinding<string | TooltipOptions>) {
    // 获取配置
    const options: TooltipOptions =
      typeof binding.value === 'string' ? { content: binding.value } : binding.value

    const { component = 'tooltip', content = '', props = {} } = options

    // 保存原始样式和内容
    el._originalStyle = el.style.cssText
    el._originalHTML = el.innerHTML

    if (component === 'tooltip') {
      const TooltipComponent = defineComponent({
        setup() {
          return () =>
            h(
              ElTooltip,
              { ...props, content, appendTo: 'body' },
              {
                default: () =>
                  h(
                    'span',
                    {
                      style:
                        'display: inline-block; width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
                    },
                    el.innerText
                  ),
              }
            )
        },
      })

      const container = document.createElement('div')
      const app = createApp(TooltipComponent)
      app.mount(container)

      // 替换 el 内容
      el.innerHTML = ''
      const tooltipEl = container.firstElementChild
      if (tooltipEl) {
        el.appendChild(tooltipEl)
      }

      // 保存引用用于卸载
      el._tooltipApp = app
      el._tooltipUnmount = () => {
        app.unmount()
        el.innerHTML = el._originalHTML || ''
      }
    } else {
      // 使用 vue-tippy
      // 创建一个 span 包裹原始内容，添加省略号样式
      const wrapper = document.createElement('span')
      wrapper.className = 'v-tooltip-ellipsis'
      wrapper.style.cssText =
        'display: inline-block !important; width: 100% !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;'
      wrapper.innerHTML = el.innerHTML

      // 清空 el 并添加 wrapper
      el.innerHTML = ''
      el.appendChild(wrapper)
      el._wrapperSpan = wrapper

      // 绑定 tippy
      import('vue-tippy').then(({ useTippy }) => {
        const tippyInstance = useTippy(wrapper, {
          content,
          theme: props.theme || 'dark',
          placement: props.placement || 'top',
          ...props,
        })
        el._tippyInstance = tippyInstance
        el._tippyUnmount = () => tippyInstance.destroy?.()
      })
    }
  },
  updated(el: TooltipElement, binding: DirectiveBinding<string | TooltipOptions>) {
    const options: TooltipOptions =
      typeof binding.value === 'string' ? { content: binding.value } : binding.value

    const { content = '' } = options

    if (el._tippyInstance) {
      el._tippyInstance.setContent?.(content)
    }
  },
  beforeUnmount(el: TooltipElement) {
    // 恢复原始内容
    el.innerHTML = el._originalHTML || ''
    // 恢复原始样式
    el.style.cssText = el._originalStyle || ''
    // 销毁 tippy 实例
    if (el._tippyUnmount) {
      el._tippyUnmount()
    }
    // 销毁 el-tooltip 实例
    if (el._tooltipUnmount) {
      el._tooltipUnmount()
    }
  },
}

export default vTooltip
