import type { MarkdownContextState } from './provider'

/* md块类型 */
export enum MarkdownBlockTypeEnum {
  Html = 'html',
  Text = 'text',
  Mermaid = 'mermaid',
  Code = 'code',
  Katex = 'katex',
}

export const MarkdownContextKey: InjectionKey<MarkdownContextState> =
  Symbol('StreamMarkdownContext')
