export interface DropdownModalProps {
  // 触发元素
  el?: HTMLElement | string | any
  width?: string | number
  offset?: number
  zIndex?: number
  closeOnClickModal?: boolean
  backgroundColor?: string
  backdrop?: boolean // 是否开启backdrop
}

export interface DropdownModalEmits {
  (e: 'open'): void
  (e: 'close'): void
}

export interface DropdownModalExpose {
  open: () => void
  close: () => void
}

