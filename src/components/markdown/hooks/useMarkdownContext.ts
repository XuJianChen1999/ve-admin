/*
 * @Author: Xujianchen
 * @Date: 2026-04-01 20:21:24
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-01 21:15:19
 * @Description: 获取Markdown上下文
 */
import { MarkdownContextKey } from '@/components/markdown/types/enum'

export const useMarkdownContext = () => {
  const context = inject(MarkdownContextKey)
  if (!context) {
    throw new Error('useMarkdownContext must be used within a <MarkdownProvider>')
  }
  return context
}