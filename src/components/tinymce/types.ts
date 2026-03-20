import type { ThemeType } from '@/stores/types/config'

export interface TinyMCEVueEditor {
  rerender: () => void
  getEditor: () => any
}

export interface TinyMCEEditorPayload {
  event: any
  editor: any
}

export interface TinyMCEProps {
  initOptions?: Record<string, any>
  height?: number
  disabled?: boolean
  id?: string
  placeholder?: string
  theme?: ThemeType
}

export interface TinyMCEEmits {
  (e: 'init', payload: TinyMCEEditorPayload): void
  (e: 'change', payload: TinyMCEEditorPayload): void
  (e: 'clear'): void
}

export interface TinyMCEExposed {
  rerender: () => void
  getEditor: () => any
}
