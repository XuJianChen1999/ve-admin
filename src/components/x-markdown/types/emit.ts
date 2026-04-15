/** code */
export const CODE_PREVIEW = 'code-preview'
export const CODE_COPY = 'code-copy'
export const CODE_EXPAND = 'expand'

/** mermaid */
export const MERMAID_PREVIEW = 'mermaid-preview'
export const MERMAID_COPY = 'mermaid-copy'
export const MERMAID_RENDER_TYPE_CHANGE = 'render-type-change'
export const MERMAID_ZOOM_IN = 'zoom-in'
export const MERMAID_ZOOM_OUT = 'zoom-out'
export const MERMAID_RESET = 'reset'
export const MERMAID_DOWNLOAD = 'download'
export const MERMAID_FULLSCREEN = 'fullscreen'

export const EMIT_NAMES = {
  CODE_PREVIEW,
  CODE_COPY,
  CODE_EXPAND,
  MERMAID_PREVIEW,
  MERMAID_COPY,
  MERMAID_RENDER_TYPE_CHANGE,
  MERMAID_ZOOM_IN,
  MERMAID_ZOOM_OUT,
  MERMAID_RESET,
  MERMAID_DOWNLOAD,
  MERMAID_FULLSCREEN,
} as const

export type EmitName = (typeof EMIT_NAMES)[keyof typeof EMIT_NAMES]
