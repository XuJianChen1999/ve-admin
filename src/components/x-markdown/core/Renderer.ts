/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 10:08:50
 * @LastEditTime: 2026-04-13 20:58:16
 * @LastEditors: Xujianchen
 * @Description: Markdown 渲染器
 */
import type { VNode } from 'vue'
import type { Config } from 'dompurify'
import type { Element, ChildNode, DataNode } from 'domhandler'
import type { XMarkdownProps, ComponentRender } from '@/components/x-markdown/types'
import { createVNode } from 'vue'
import { parseDocument, DomUtils } from 'htmlparser2'
import {
  getTagInstanceId,
  detectUnclosedComponentTags,
} from '@/components/x-markdown/helper/detectUnclosedComponentTags'
import { TokenTypeMap } from '@/components/x-markdown/types/enum'
import AnimationText from '@/components/x-markdown/components/animation-text/index.vue'
import DOMPurify from 'dompurify'

interface RendererOptions {
  components?: XMarkdownProps['components']
  dompurifyConfig?: Config
  streaming?: XMarkdownProps['streaming']
  codeRender?: ComponentRender
  mermaidRender?: ComponentRender
}

export default class Renderer {
  private readonly options: RendererOptions
  private static readonly NON_WHITESPACE_REGEX = /[^\r\n\s]+/

  constructor(options: RendererOptions = {}) {
    this.options = options
  }

  // 检测 HTML 字符串中未关闭的自定义组件标签
  private detectUnclosedTags(htmlString: string): Set<string> {
    return detectUnclosedComponentTags(htmlString, Object.keys(this.options.components ?? {}))
  }

  // 创建替换元素函数，用于替换 HTML 中的自定义组件标签
  private createReplaceElement(
    unclosedTags: Set<string> | undefined,
    cidRef: { current: number; tagIndexes: Record<string, number> }
  ) {
    const { enableAnimation, animationConfig } = this.options.streaming || {}
    return (domNode: ChildNode): VNode | string | undefined => {
      const key = `x-markdown-component-${cidRef.current++}`

      // 处理文本节点
      if ((domNode.type as string) === TokenTypeMap.Text) {
        const data = (domNode as DataNode).data ?? ''
        const isValidTextNode = Renderer.NON_WHITESPACE_REGEX.test(data)
        const parentTagName = (domNode.parent as Element)?.name
        const isParentCustomComponent = parentTagName && this.options.components?.[parentTagName]
        const shouldReplaceText = enableAnimation && isValidTextNode && !isParentCustomComponent

        if (shouldReplaceText) {
          return h(AnimationText, { text: data, key, animationConfig })
        }
        return data
      }

      if (!('name' in domNode)) return

      const element = domNode as Element
      const { name, attribs, children } = element
      const renderElement = this.options.components?.[name]

      if (renderElement) {
        cidRef.tagIndexes[name] = (cidRef.tagIndexes[name] ?? 0) + 1
        const instanceIndex = cidRef.tagIndexes[name]
        const streamStatus = unclosedTags?.has(getTagInstanceId(name, instanceIndex))
          ? 'loading'
          : 'done'
        const props: Record<string, unknown> = {
          streamStatus,
          instanceIndex,
          key,
          ...attribs,
          ...(attribs?.disabled !== undefined && { disabled: true }),
          ...(attribs?.checked !== undefined && { checked: true }),
        }

        // 合并 className、classname、class 属性
        const classes = [props.className, props.classname, props.class]
          .filter(Boolean)
          .join(' ')
          .trim()
        props.className = classes || ''

        if (name === TokenTypeMap.Code) {
          const { 'data-block': block = 'false', 'data-state': codeStreamStatus = 'done' } =
            attribs || {}
          props.block = block === 'true'
          props.streamStatus = codeStreamStatus === 'loading' ? 'loading' : 'done'
          const langFromData = attribs?.['data-lang']
          const langFromClass =
            attribs?.class?.match(/(?:^|\s)language-([^\s]+)/)?.[1] ??
            attribs?.class?.match(/(?:^|\s)lang-([^\s]+)/)?.[1]
          const lang = langFromData || langFromClass
          const propMappings = {
            lang,
            children: children ? DomUtils.textContent(children) : undefined,
            codeRender: this.options.codeRender,
            mermaidRender: this.options.mermaidRender,
          }

          Object.entries(propMappings).forEach(([key, value]) => {
            if (value) {
              props[key] = value
            }
          })
        } else if (name === TokenTypeMap.Mermaid) {
          // mermaid 组件的 children 必须是字符串
          if (children) {
            props.children = DomUtils.textContent(children)
          }
        } else if (children) {
          props.children = this.processChildren(children, unclosedTags, cidRef)
        }

        return createVNode(renderElement, props)
      }

      // 普通 HTML 元素（非自定义组件），渲染为原生标签
      const processedChildren = children
        ? this.processChildren(children, unclosedTags, cidRef)
        : undefined
      return createVNode(name, { key, ...attribs }, processedChildren)
    }
  }

  // 处理子节点
  private processChildren(
    children: ChildNode[],
    unclosedTags: Set<string> | undefined,
    cidRef: { current: number; tagIndexes: Record<string, number> }
  ): (VNode | string)[] | undefined {
    const replace = this.createReplaceElement(unclosedTags, cidRef)
    const result: (VNode | string)[] = []

    for (const child of children) {
      const replaced = replace(child)
      if (replaced !== undefined) {
        if (Array.isArray(replaced)) {
          result.push(...replaced)
        } else {
          result.push(replaced)
        }
      }
    }

    return result.length > 0 ? result : undefined
  }

  // 配置 DOMPurify 以保留组件和 target 属性，过滤其余所有内容
  private configureDOMPurify(): Config {
    const customComponents = Object.keys(this.options.components || {})
    const userConfig = this.options.dompurifyConfig || {}

    const allowedTags = Array.isArray(userConfig.ADD_TAGS) ? userConfig.ADD_TAGS : []
    const addAttr = Array.isArray(userConfig.ADD_ATTR) ? userConfig.ADD_ATTR : []

    return {
      ...userConfig,
      ADD_TAGS: Array.from(new Set([...customComponents, ...allowedTags])),
      ADD_ATTR: Array.from(new Set(['target', 'rel', ...addAttr])),
    }
  }

  // 处理 HTML 字符串，返回 VNode 数组
  public processHtml(htmlString: string): (VNode | string)[] {
    const unclosedTags = this.detectUnclosedTags(htmlString)
    const cidRef = { current: 0, tagIndexes: {} }

    // 使用 DOMPurify 清理 HTML，保留自定义组件和 target 属性
    const purifyConfig = this.configureDOMPurify()
    const cleanHtml = DOMPurify.sanitize(htmlString, purifyConfig)
    const document = parseDocument(cleanHtml)
    const replace = this.createReplaceElement(unclosedTags, cidRef)
    const rootNodes = DomUtils.getChildren(document)
    const result: (VNode | string)[] = []

    for (const node of rootNodes) {
      const replaced = replace(node)
      if (replaced !== undefined) {
        if (Array.isArray(replaced)) {
          result.push(...replaced)
        } else {
          result.push(replaced)
        }
      }
    }

    return result
  }

  public render(html: string): (VNode | string)[] | null {
    return this.processHtml(html)
  }
}
