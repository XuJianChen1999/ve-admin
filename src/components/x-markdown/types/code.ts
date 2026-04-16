/*
 * @Author: Xujianchen
 * @Date: 2026-04-09 18:16:15
 * @LastEditTime: 2026-04-16 17:56:41
 * @LastEditors: Xujianchen
 * @Description: code 组件相关接口
 */
import type { CSSProperties } from 'vue'
import type { ComponentRender } from './index'

export type SemanticType = 'root' | 'header' | 'headerTitle' | 'code'

// 语法高亮器的额外属性 (highlight.js 配置选项)
export interface HighlightOptions {
  language?: string
  code?: string
  ignoreIllegals?: boolean
  enableHighlight?: boolean // 是否开启语法高亮
  enableLineNumbers?: boolean // 是否开启行号
  highlight?: (code: string, lang: string) => string
}

export interface CodeProps {
  // 实例索引（用于父组件收集实例）
  instanceIndex?: number
  // 代码语言类型
  lang?: string
  // 是否开启语法高亮
  enableHighlight?: boolean
  // 是否展示折叠按钮
  showCollapse?: boolean
  // 代码内容
  children: string
  // 是否为块级代码（否则为行内代码）
  block?: boolean
  // 头部内容，为 null 时不显示头部
  header?: boolean | string | (() => string | false) | null
  // 自定义渲染
  codeRender?: ComponentRender
  // 样式类名的前缀
  prefixCls?: string
  // 根节点样式
  style?: CSSProperties
  // 额外的 className
  className?: string
  // 语法高亮器的额外属性 (highlight.js 配置选项)
  highlightProps?: Partial<HighlightOptions>
  // 语义化结构 className
  classNames?: Partial<Record<SemanticType, string>>
  // 语义化结构 style
  styles?: Partial<Record<SemanticType, CSSProperties>>
  // inline code style
  inlineCodeStyle?: CSSProperties
  // block code最大可滚动高度
  blockCodeMaxHeight?: string | number
  /**
   * @desc 是否使用轻量模式，根据 lang 自动按需加载语言支持，大幅减少打包体积
   * @default true
   * @example
   * ```vue
   * <!-- 使用轻量模式（默认，只加载需要的语言，打包体积小） -->
   * <Code lang="javascript">{{ code }}</Code>
   *
   * <!-- 使用全量模式（包含所有语言，打包体积较大） -->
   * <Code lang="javascript" :prism-light-mode="false">
   *   {{ code }}
   * </Code>
   * ```
   */
  prismLightMode?: boolean
}

export interface CodeEmits {
  (e: 'code-preview'): void
  (e: 'copy', payload: string): void
  (e: 'expand', payload: boolean): void
}

export interface CodeExposed {
  container: Ref<HTMLElement | null>
  highlightCode: (options: HighlightOptions) => string
  handlePreview: () => void
}
