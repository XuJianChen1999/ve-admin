/*
 * @Author: Xujianchen
 * @Date: 2026-04-01 11:05:12
 * @LastEditTime: 2026-04-01 11:11:12
 * @LastEditors: Xujianchen
 * @Description: Markdown上下文状态
 */
import type { ThemeType } from '@/stores/types/config'

export interface ComponentConfig {
  [key: string]: any
}

export interface MarkdownContextState {
  theme: Ref<ThemeType>
  isStreaming: Ref<boolean>
  codeConfig: Ref<ComponentConfig>
  mermaidConfig: Ref<ComponentConfig>
  katexConfig: Ref<ComponentConfig>
  [key: string]: any
}
