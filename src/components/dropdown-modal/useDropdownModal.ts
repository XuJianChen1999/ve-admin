import type { CSSProperties } from 'vue'
import type { DropdownModalProps } from '@/components/dropdown-modal/types'
import { isHtmlElement, isFunc, isNumber } from '@/utils/type'
import useConfigStore from '@/stores/modules/config'

const BASE_TOP_OFFSET = 4

const useDropdownModal = (props: DropdownModalProps) => {
  const configStore = useConfigStore()

  const isMobile = computed(() => configStore.isMobile)
  const maskStyle = computed<CSSProperties>(() => {
    const rect = getRectInfo()
    if (!rect) return { display: 'none' }

    const { backgroundColor, backdrop, zIndex } = props
    return {
      position: 'fixed',
      top: `${rect.bottom + BASE_TOP_OFFSET}px`,
      left: '0',
      width: '100%',
      height: `calc(100% - ${rect.bottom}px)`,
      zIndex: (zIndex ?? 2000) - 1,
      backgroundColor: backdrop ? 'rgba(0, 0, 0, 0.1)' : backgroundColor,
      backdropFilter: backdrop ? 'blur(8px)' : 'none',
    }
  })
  const dropdownStyle = computed<CSSProperties>(() => {
    const rect = getRectInfo()
    if (!rect) return { display: 'none' }

    const { width, offset, zIndex } = props
    return {
      position: 'fixed',
      top: `${rect.bottom + (offset ?? 0) + BASE_TOP_OFFSET}px`,
      left: `${rect.left}px`,
      width: isMobile.value ? '90%' : isNumber(width) ? `${width}px` : width,
      zIndex,
      pointerEvents: 'auto',
    }
  })

  // 获取触发元素
  const getTriggerElement = (): HTMLElement | null => {
    if (!props.el) return null

    const el = props.el as any
    const target = isFunc(el) ? el() : (el.value ?? el)
    if (!target) return null

    return isHtmlElement(target) ? target : document.querySelector(target)
  }

  // 获取触发元素位置
  const getRectInfo = (): DOMRect | null => {
    const el = getTriggerElement()
    if (!el) return null

    return el.getBoundingClientRect()
  }

  // 动画
  const animate = (el: Element, done: () => void, isEnter: boolean) => {
    const { maskEl, dropdownEl } = getDropdownElement(el)

    if (isEnter) {
      maskEl.style.opacity = '0'
      dropdownEl.style.clipPath = 'polygon(0 0, 100% 0, 100% 0, 0 0)'
      requestAnimationFrame(() => {
        maskEl.style.transition = 'opacity 0.25s ease-out'
        dropdownEl.style.transition = 'clip-path 0.25s ease-out'
        maskEl.style.opacity = '1'
        dropdownEl.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
      })
      setTimeout(done, 250)
    } else {
      requestAnimationFrame(() => {
        maskEl.style.transition = 'opacity 0.2s ease-in'
        dropdownEl.style.transition = 'clip-path 0.2s ease-in'
        maskEl.style.opacity = '0'
        dropdownEl.style.clipPath = 'polygon(0 0, 100% 0, 100% 0, 0 0)'
      })
      setTimeout(done, 200)
    }
  }

  // 获取遮罩、内容元素
  const getDropdownElement = (
    el: Element | Document
  ): { maskEl: HTMLElement; dropdownEl: HTMLElement; triggerEl: HTMLElement | null } => {
    const maskEl = el.querySelector('.dropdown-modal-mask') as HTMLElement
    const dropdownEl = el.querySelector('.dropdown-modal-content') as HTMLElement

    return {
      maskEl,
      dropdownEl,
      triggerEl: getTriggerElement(),
    }
  }

  return {
    maskStyle,
    dropdownStyle,
    BASE_TOP_OFFSET,
    animate,
    getRectInfo,
    getTriggerElement,
    getDropdownElement,
  }
}

export default useDropdownModal
