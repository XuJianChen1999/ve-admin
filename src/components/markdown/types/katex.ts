import type { BaseMarkdownProps } from './index'

export interface KatexProps extends BaseMarkdownProps {
  // katex 配置，详情看文档 https://katex.org/docs/options
  katexConfig?: Record<string, any>
}

export interface KatexExposed {
  katexRender: (renderContent?: string) => Promise<void>
}
