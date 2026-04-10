/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 11:34:42
 * @LastEditTime: 2026-04-09 18:22:13
 * @LastEditors: Xujianchen
 * @Description: MarkdownProvider上下文
 */
import type { InjectionKey } from 'vue'
import type { ProviderProps } from '@/components/x-markdown/interface/context'

export const XProviderContextKey: InjectionKey<ProviderProps> = Symbol('XProviderContext')

export const useProviderContext = () => {
  const context = inject(XProviderContextKey, {} as ProviderProps)
  return context
}
