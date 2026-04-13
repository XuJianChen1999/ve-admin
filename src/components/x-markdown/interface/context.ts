/*
 * @Author: Xujianchen
 * @Date: 2026-04-09 18:19:49
 * @LastEditTime: 2026-04-13 19:13:55
 * @LastEditors: Xujianchen
 * @Description: MarkdownProvider上下文
 */
import type { CSSProperties } from 'vue'
import type { AnyObject, ShortcutKeys } from '@/components/x-markdown/interface/extra'
import type { CodeProps } from '@/components/x-markdown/interface/code'
import type { MermaidProps } from '@/components/x-markdown/interface/mermaid'
import type { ComponentRender } from '@/components/x-markdown/interface'

interface BaseComponentConfig {
  style: CSSProperties
  styles: Record<string, CSSProperties>
  className: string
  classNames: Record<string, string>
}
export interface XComponentConfig extends BaseComponentConfig {
  shortcutKeys: Record<string, ShortcutKeys>
}

type ComponentConfig<
  CompProps extends AnyObject,
  PickType extends keyof CompProps = keyof BaseComponentConfig,
> = Pick<CompProps, PickType>

export interface XComponentsConfig {
  codeHighlight?: ComponentConfig<CodeProps>
  mermaid?: ComponentConfig<MermaidProps>
}

export interface ProviderProps extends XComponentsConfig {
  theme?: string
  locale?: string
  iconPrefixCls?: string
  csp?: Record<string, string>
  // Component-specific configs
  actions?: ComponentConfig<AnyObject>
  attachments?: ComponentConfig<AnyObject>
  bubble?: ComponentConfig<AnyObject>
  conversations?: ComponentConfig<AnyObject>
  prompts?: ComponentConfig<AnyObject>
  sender?: ComponentConfig<AnyObject>
  suggestion?: ComponentConfig<AnyObject>
  thoughtChain?: ComponentConfig<AnyObject>
  welcome?: ComponentConfig<AnyObject>
  fileCard?: ComponentConfig<AnyObject>
  think?: ComponentConfig<AnyObject>
  // 自定义渲染
  codeRender?: ComponentRender
  mermaidRender?: ComponentRender
}
