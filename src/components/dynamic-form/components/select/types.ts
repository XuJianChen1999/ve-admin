export type SelectModelValue =
  | string
  | number
  | boolean
  | Record<string, any>
  | (string | number | boolean | Record<string, any>)[]

export type PopupScrollType = { scrollTop: number; scrollLeft: number }

export interface SelectOption {
  label?: string
  value?: any
  disabled?: boolean
  render?: (option: SelectOption) => VNode
}

export interface SelectProps {
  options?: Array<SelectOption>
}

export interface SelectEmits {
  (e: 'change', value: SelectModelValue): void
  (e: 'visible-change', value: boolean): void
  (e: 'remove-tag', tagValue: any): void
  (e: 'clear'): void
  (e: 'blur'): void
  (e: 'focus', value: FocusEvent): void
  (e: 'popup-scroll', value: PopupScrollType): void
}
