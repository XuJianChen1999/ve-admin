import type { BaseMarkdownProps } from './index'

export interface HtmlProps extends BaseMarkdownProps {
  isCursor?: boolean
  renderHtml?: boolean
  htmlConfig?: Record<string, any>
}
