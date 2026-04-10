/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 11:29:06
 * @LastEditTime: 2026-04-09 18:28:55
 * @LastEditors: Xujianchen
 * @Description: Mermaid组件参数
 */
import type { CSSProperties, Component } from 'vue'
import type { MermaidConfig } from 'mermaid'
import type { CodeProps } from '@/components/x-markdown/interface/code'
import type { ActionItemType } from '@/components/x-markdown/interface'

export enum RenderType {
  Code = 'code',
  Image = 'image',
}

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
  onRenderTypeChange?: (value: RenderType) => void
}
