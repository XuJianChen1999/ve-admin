/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 11:29:06
 * @LastEditTime: 2026-04-15 12:13:33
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
  // 实例索引（用于父组件收集实例）
  instanceIndex?: number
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

export interface MermaidEmits {
  (e: 'copy', payload: string): void
  (e: 'render-type-change', payload: MermaidRenderMap): void
  (e: 'zoom-in'): void
  (e: 'zoom-out'): void
  (e: 'reset'): void
  (e: 'zoom-out'): void
  (e: 'download'): void
}

export interface MermaidExposed {
  contentEl: HTMLElement | null
  scale: number
  position: { x: number; y: number }
  reset: () => void
  download: () => void
  zoomIn: () => void
  zoomOut: () => void
  renderMermaid: () => void
  handleFullscreen: () => void
}
