/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 09:37:19
 * @LastEditTime: 2026-04-15 14:10:46
 * @LastEditors: Xujianchen
 * @Description: XMarkdown 组件参数
 */
import type { CSSProperties, FunctionalComponent } from 'vue'
import type { MarkedExtension } from 'marked'
import type { Config } from 'dompurify'
import type { ThemeType } from '@/stores/types/config'
import type {
  StreamStatus,
  StreamingOption,
} from '@/components/x-markdown/types/stream'
import type { CodeProps, CodeEmits, CodeExposed } from '@/components/x-markdown/types/code'
import type {
  MermaidProps,
  MermaidEmits,
  MermaidExposed,
} from '@/components/x-markdown/types/mermaid'

/**
 * @description DOM节点信息（用于markdown解析后的节点）
 */
export interface DOMNode {
  type?: string
  name?: string
  attribs?: Record<string, string>
  children?: DOMNode[]
  data?: string
}

export type ComponentType = Component | FunctionalComponent | (() => VNode)

export type ComponentProps<T extends Record<string, unknown> = Record<string, unknown>> = Record<
  string,
  unknown
> & {
  // 组件对应的 DOM 节点，包含解析后的 DOM 节点信息
  domNode: DOMNode
  // 流式状态，`loading` 表示正在加载，`done` 表示加载完成
  streamStatus: StreamStatus
  // 代码块 info string（包含语言与参数，来自 marked 的 lang）
  lang?: string
  // 是否为块级 code（仅 code 组件）*/
  block?: boolean
} & T

export interface ComponentRender {
  control?: ComponentType
  toolbar?: ComponentType
  content?: ComponentType
}

/**
 * @description XMarkdown 组件参数
 */
export interface XMarkdownProps {
  // 需要渲染的 Markdown 内容
  content?: string
  // Markdown 内容，作为 `content` 属性的别名
  children?: string
  // 用于替换 HTML 元素的自定义 Vue 组件映射，组件会接收 domNode、streamStatus 等属性
  components?: Record<string, any>
  // 流式渲染行为的配置
  streaming?: StreamingOption
  // Markdown 解析和扩展的 Marked.js 配置
  config?: MarkedExtension
  // 根元素的额外 CSS 类名
  rootClassName?: string
  // 根容器的额外 CSS 类名
  className?: string
  // 段落元素的自定义 HTML 标签，防止自定义组件包含块级元素时的验证错误
  paragraphTag?: string
  // 根容器的内联样式
  style?: CSSProperties
  // 组件的 CSS 类名前缀
  prefixCls?: string
  // 是否为所有锚点标签添加 `target="_blank"`
  openLinksInNewTab?: boolean
  // HTML 净化和 XSS 防护的 DOMPurify 配置
  dompurifyConfig?: Config
  // 是否保护自定义标签中的换行符
  protectCustomTagNewlines?: boolean
  // 是否将 Markdown 中的原始 HTML 转义为纯文本展示（不解析为真实 HTML），避免 XSS 同时保留内容
  escapeRawHtml?: boolean
  // 是否启用调试模式，显示性能监控浮层，包含 FPS、内存占用、渲染时间等关键指标
  debug?: boolean
  // 主题风格，可选 'light' | 'dark'，默认 'light'
  theme?: ThemeType
  // 根容器的高度，默认500px
  height?: string
  // code 组件相关配置
  codeConfig?: CodeProps
  // mermaid 组件相关配置
  mermaidConfig?: MermaidProps
  // 自定义渲染代码块
  codeRender?: ComponentRender
  // 自定义渲染 mermaid
  mermaidRender?: ComponentRender
}

export interface XMarkdownEmits extends CodeEmits, MermaidEmits {}

export interface XMarkdownExposed {
  codeInstances: Record<string | number, CodeExposed>
  mermaidInstances: Record<string | number, MermaidExposed>
}

/**
 * @description 自定义操作按钮参数
 */
export interface ActionItemType {
  // 自定义操作的唯一标识
  key?: string
  // 自定义操作的显示标签
  label?: string
  // 自定义操作的图标
  icon?: string | Component
  // 点击自定义操作按钮时的回调函数
  onItemClick?: (info?: ActionItemType) => void
  // 危险状态
  danger?: boolean
  // 子操作项
  subItems?: Omit<ActionItemType, 'subItems' | 'triggerSubMenuAction' | 'actionRender'>[]
  // 自定义渲染操作项内容
  actionRender?: Component | ((item: ActionItemType) => VNode | Component)
}
