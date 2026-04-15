/*
 * @Author: Xujianchen
 * @Date: 2026-04-13 20:36:20
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-15 14:54:11
 * @Description: 枚举值
 */
import type { ProviderProps } from '@/components/x-markdown/types/context'

export enum TokenTypeMap {
  Code = 'code',
  Mermaid = 'mermaid',
  Text = 'text',
  Katex = 'katex',
  Html = 'html',
  Tag = 'tag',
}

export enum ComponentNameMap {
  CodeHighlight = 'codeHighlight',
  Mermaid = 'mermaid',
}

export enum MermaidRenderMap {
  Code = 'code',
  Image = 'image',
}

export const PROVIDER_CONTEXT_KEY: InjectionKey<ProviderProps> = Symbol('PROVIDER_CONTEXT_KEY')

export const RENDER_TYPE_KEY: InjectionKey<Ref<MermaidRenderMap>> = Symbol('RENDER_TYPE_KEY')

export const COMPONENTS_INSTANCE = Symbol('COMPONENTS_INSTANCE')
