export interface DropdownModalProps {
  // 触发元素
  el?: HTMLElement | string | any
  width?: string | number
  offset?: number
  zIndex?: number
  closeOnClickModal?: boolean
  closeOnOutside?: boolean // 是否点击外部关闭弹窗
  backdrop?: boolean // 是否开启backdrop
  backgroundColor?: string
}

export interface DropdownModalEmits {
  (e: 'open'): void
  (e: 'close'): void
}

export interface DropdownModalExpose {
  open: () => void
  close: () => void
}

export type RectResult = Partial<DOMRect> & { display?: string }
