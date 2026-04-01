import type { BaseMarkdownProps } from './index'

/* mermaid工具栏配置 */
export interface MermaidToolbarConfig {
  showToolbar?: boolean
  showFullscreen?: boolean
  showZoomIn?: boolean
  showZoomOut?: boolean
  showReset?: boolean
  showDownload?: boolean
  toolbarStyle?: Record<string, any>
  toolbarClass?: string
  iconColor?: string
  tabTextColor?: string
  hoverBackgroundColor?: string
  tabActiveBackgroundColor?: string
}

/* mermaid参数 */
export interface MermaidProps extends BaseMarkdownProps {
  toolbarConfig?: MermaidToolbarConfig
  enableMouseZoom?: boolean
  mermaidConfig?: Record<string, any>
}

export interface MermaidExposed {
  handleZoomIn: () => void
  handleZoomOut: () => void
  handleReset: () => void
  handleFullscreen: () => void
  handleToggleCode: () => void
  handleCopyCode: () => Promise<void>
  handleDownload: () => void
  mermaidRender: () => void
}

/* mermaid工具栏参数 */
export interface MermaidToolbarProps {
  toolbarConfig?: MermaidToolbarConfig
  isSourceCodeMode?: boolean
  sourceCode?: string
}

/* emits */
export interface MermaidToolbarEmits {
  (e: 'zoom-in'): void
  (e: 'zoom-out'): void
  (e: 'reset'): void
  (e: 'fullscreen'): void
  (e: 'toggle-code'): void
  (e: 'copy-code'): void
  (e: 'download'): void
}

/* mermaid缩放控制 */
export interface MermaidZoomControls {
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
  fullscreen: () => void
  destroy: () => void
  initialize: () => void
}

/* mermaid缩放参数 */
export interface UseMermaidZoomOptions {
  container: Ref<HTMLElement | null>
  scaleStep?: number
  minScale?: number
  maxScale?: number
}
