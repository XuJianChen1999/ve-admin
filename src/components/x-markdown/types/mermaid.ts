/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 11:29:06
 * @LastEditTime: 2026-04-13 21:56:02
 * @LastEditors: Xujianchen
 * @Description: Mermaid组件参数
 */
import type { CSSProperties, Component } from 'vue'
import type { MermaidConfig } from 'mermaid'
import type { CodeProps } from '@/components/x-markdown/types/code'
import type { ActionItemType } from '@/components/x-markdown/types'
import { MermaidRenderMap } from '@/components/x-markdown/types/enum'

export type MermaidType = 'root' | 'header' | 'graph' | 'code'

export interface MermaidProps {
  children: string
  header?: Component | null
  prefixCls?: string
  style?: CSSProperties
  className?: string
  highlightProps?: CodeProps['highlightProps']
  config?: MermaidConfig
  actions?: {
    enableZoom?: boolean
    enableDownload?: boolean
    enableCopy?: boolean
    customActions?: ActionItemType[]
  }
  // Semantic
  classNames?: Partial<Record<MermaidType, string>>
  styles?: Partial<Record<MermaidType, CSSProperties>>
  onRenderTypeChange?: (value: MermaidRenderMap) => void
}
