import type { BaseMarkdownProps, MarkdownThemeKey } from '@/components/markdown/types'

/* 渲染 Shiki 选项 */
export interface RenderShikiOptions extends Omit<BaseMarkdownProps, 'theme'> {
  enableLineNumbers?: boolean
  isDark: boolean
  darkKey?: MarkdownThemeKey
  lightKey?: MarkdownThemeKey
}

/* Shiki Return 类型 */
export interface UseShikiReturn {
  html: Ref<string>
  isLoading: Ref<boolean>
  highlight: (options: RenderShikiOptions) => Promise<void>
  dispose: () => void
}
