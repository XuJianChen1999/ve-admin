import type { Component } from 'vue'

/**
 * @description 流式渲染状态
 */
export type StreamStatus = 'loading' | 'done'

/**
 * @description 流式渲染过程中的 Markdown 格式
 */
export enum StreamCacheTokenType {
  Text = 'text',
  Link = 'link',
  Image = 'image',
  Html = 'html',
  Emphasis = 'emphasis',
  List = 'list',
  Table = 'table',
  InlineCode = 'inline-code',
}

/**
 * @description 尾部动画配置
 */
export interface TailConfig {
  // 尾部显示的内容，默认为 `▋`
  content?: string
  // 自定义尾部组件，优先级高于 content
  component?: Component<{ content?: string }>
}

/**
 * @description 动画配置
 */
export interface AnimationConfig {
  // 淡入动画的持续时间（毫秒）
  fadeDuration?: number
  // 动画的缓动函数
  easing?: string
}

/**
 * @description 流式渲染配置
 */
export interface StreamingOption {
  // 指示是否还有后续内容块，为 false 时刷新所有缓存并完成渲染
  hasNextChunk?: boolean
  // 为块级元素（p、li、h1、h2、h3、h4）启用文字淡入动画
  enableAnimation?: boolean
  // 文字出现动画效果的配置
  animationConfig?: AnimationConfig
  // 是否启用尾部动画；传入 `true` 使用默认 `▋`，传入对象可自定义内容
  tail?: boolean | TailConfig
  // 未完成的 Markdown 格式转换为自定义加载组件的映射配置，用于在流式渲染过程中为未闭合的链接和图片提供自定义loading组件
  incompleteMarkdownComponentMap?: Partial<
    Record<
      Exclude<(typeof StreamCacheTokenType)[keyof typeof StreamCacheTokenType], 'text'>,
      string
    >
  >
}

export interface Recognizer {
  tokenType: StreamCacheTokenType
  isStartOfToken: (markdown: string) => boolean
  isStreamingValid: (markdown: string) => boolean
  getCommitPrefix?: (pending: string) => string | null
}

export interface StreamCache {
  pending: string
  token: StreamCacheTokenType
  processedLength: number
  completeMarkdown: string
}
