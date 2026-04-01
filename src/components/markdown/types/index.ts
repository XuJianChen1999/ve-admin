import type { ThemeType } from '@/stores/types/config'
import type { CodeProps, CodeEmits } from './code'
import type { KatexProps } from './katex'
import type { MermaidProps, MermaidToolbarEmits } from './mermaid'
import { MarkdownBlockTypeEnum } from './enum'
import { themeLoaders } from '../components/code/helper/loader'

export type MarkdownThemeKey = keyof typeof themeLoaders

export type MarkdownBlockType = (typeof MarkdownBlockTypeEnum)[keyof typeof MarkdownBlockTypeEnum]

/* md基础参数 */
export interface BaseMarkdownProps {
  content?: string
  theme?: ThemeType
  darkKey?: MarkdownThemeKey // 对应主题中themeLoaders中的key值
  lightKey?: MarkdownThemeKey // 对应主题中themeLoaders中的key值
  lang?: string
  id?: string
}

/* md属性 */
export interface MarkdownProps extends BaseMarkdownProps {
  isStreaming?: boolean
  width?: string
  height?: string
  backgroundColor?: string
  codeConfig?: CodeProps['codeConfig']
  katexConfig?: KatexProps['katexConfig']
  mermaidConfig?: MermaidProps['mermaidConfig']
}

/* md事件 */
export interface MarkdownEmits extends CodeEmits, MermaidToolbarEmits {
  (e: 'copy', value: string): void
}

/* block */
export interface ParseMarkdownBlock {
  id?: string
  type: MarkdownBlockType
  content: string
  lang?: string
}
