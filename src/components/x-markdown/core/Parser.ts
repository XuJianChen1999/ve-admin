/*
 * @Author: Xujianchen
 * @Date: 2026-04-07 10:08:08
 * @LastEditTime: 2026-04-13 21:02:49
 * @LastEditors: Xujianchen
 * @Description: Markdown 解析器
 */
import type { XMarkdownProps } from '@/components/x-markdown/types'
import type { Token, Tokens } from 'marked'
import { TokenTypeMap } from '@/components/x-markdown/types/enum'
import { Marked, Renderer } from 'marked'
import { other, escapeHtml } from '@/components/x-markdown/helper/escape'

const TAIL_MARKER = Symbol('tailMarker')

type ParserOptions = {
  markedConfig?: XMarkdownProps['config']
  paragraphTag?: string
  openLinksInNewTab?: boolean
  components?: XMarkdownProps['components']
  protectCustomTagNewlines?: boolean
  escapeRawHtml?: boolean
}

type ParseOptions = {
  injectTail?: boolean
}

type MarkableToken = Token & { [TAIL_MARKER]?: boolean }

export default class Parser {
  options: ParserOptions
  markdownInstance: Marked
  private injectTail = false

  constructor(options: ParserOptions = {}) {
    this.options = options
    this.markdownInstance = new Marked()

    this.configureLinkRenderer()
    this.configureParagraphRenderer()
    this.configureCodeRenderer()
    this.configureHtmlEscapeRenderer()
    this.configureTailInjection()
    this.markdownInstance.use(options.markedConfig || {})
  }

  private configureHtmlEscapeRenderer() {
    if (!this.options.escapeRawHtml) return

    this.markdownInstance.use({
      renderer: {
        html(this: Renderer, token: Tokens.HTML | Tokens.Tag) {
          const { raw = '', text = '' } = token
          return escapeHtml(raw || text, true)
        },
      },
    })
  }

  private configureLinkRenderer() {
    if (!this.options.openLinksInNewTab) return

    this.markdownInstance.use({
      renderer: {
        link(this: Renderer, { href, title, tokens }: Tokens.Link) {
          const text = this.parser.parseInline(tokens)
          const titleAttr = title ? ` title="${title}"` : ''
          return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
        },
      },
    })
  }

  private configureParagraphRenderer() {
    const { paragraphTag } = this.options
    if (!paragraphTag) return

    this.markdownInstance.use({
      renderer: {
        paragraph(this: Renderer, { tokens }: Tokens.Paragraph) {
          return `<${paragraphTag}>${this.parser.parseInline(tokens)}</${paragraphTag}>\n`
        },
      },
    })
  }

  private configureCodeRenderer() {
    this.markdownInstance.use({
      renderer: {
        code({ text, raw, lang, escaped, codeBlockStyle }: Tokens.Code): string {
          const infoString = (lang || '').trim()
          const langString = infoString.match(other.notSpaceStart)?.[0]
          const code = `${text.replace(other.endingNewline, '')}\n`
          const isIndentedCode = codeBlockStyle === 'indented'
          const streamStatus =
            isIndentedCode || other.completeFencedCode.test(raw) ? 'done' : 'loading'

          // 对于 mermaid 块，渲染为自定义组件标签
          if (langString === TokenTypeMap.Mermaid && !isIndentedCode) {
            const escapedCode = escaped ? code : escapeHtml(code, true)
            return `<mermaid data-block="true" data-state="${streamStatus}">${escapedCode}</mermaid>\n`
          }

          const escapedCode = escaped ? code : escapeHtml(code, true)
          const classAttr = langString ? ` class="language-${escapeHtml(langString)}"` : ''
          const dataAttrs =
            ` data-block="true" data-state="${streamStatus}"` +
            (infoString ? ` data-lang="${escapeHtml(infoString)}"` : '')

          return `<pre><code${dataAttrs}${classAttr}>${escapedCode}</code></pre>\n`
        },
      },
    })
  }

  private configureTailInjection() {
    this.markdownInstance.use({
      hooks: {
        processAllTokens: (tokens) => {
          if (!this.injectTail) return tokens

          const lastTextToken = this.findLastTextToken(tokens as Token[])
          if (lastTextToken) {
            ;(lastTextToken as MarkableToken)[TAIL_MARKER] = true
          }
          return tokens
        },
      },
      renderer: {
        text(this: Renderer, token: Tokens.Text | Tokens.Escape) {
          const text =
            'tokens' in token && token.tokens
              ? this.parser.parseInline(token.tokens)
              : TokenTypeMap.Text in token
                ? token.text
                : ''

          // Inject xmd-tail after the marked text token
          if ((token as MarkableToken)[TAIL_MARKER]) {
            return `${text}<xmd-tail></xmd-tail>`
          }
          return text
        },
      },
    })
  }

  private protectCustomTags(content: string): {
    protected: string
    placeholders: Map<string, string>
  } {
    const placeholders = new Map<string, string>()
    const customTagNames = Object.keys(this.options.components || {})

    if (customTagNames.length === 0) {
      return { protected: content, placeholders }
    }

    let placeholderIndex = 0
    const tagNamePattern = customTagNames
      .map((name) => name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|')

    const openTagRegex = new RegExp(`<(${tagNamePattern})(?:\\s[^>]*)?>`, 'gi')
    const closeTagRegex = new RegExp(`</(${tagNamePattern})>`, 'gi')

    const positions: Array<{
      index: number
      type: 'open' | 'close'
      tagName: string
      match: string
    }> = []

    let match = openTagRegex.exec(content)
    while (match !== null) {
      positions.push({
        index: match.index,
        type: 'open',
        tagName: match[1]!.toLowerCase(),
        match: match[0],
      })
      match = openTagRegex.exec(content)
    }

    closeTagRegex.lastIndex = 0
    match = closeTagRegex.exec(content)
    while (match !== null) {
      positions.push({
        index: match.index,
        type: 'close',
        tagName: match[1]!.toLowerCase(),
        match: match[0],
      })
      match = closeTagRegex.exec(content)
    }

    positions.sort((a, b) => a.index - b.index)

    const stack: Array<{ tagName: string; start: number; openTag: string }> = []
    const result: string[] = []
    let lastIndex = 0

    for (const pos of positions) {
      if (pos.type === 'open') {
        // 自闭标签没有内部内容
        if (!pos.match.endsWith('/>')) {
          stack.push({ tagName: pos.tagName, start: pos.index, openTag: pos.match })
        }
      } else if (
        pos.type === 'close' &&
        stack.length > 0 &&
        stack[stack.length - 1]!.tagName === pos.tagName
      ) {
        const open = stack.pop()!
        if (stack.length === 0) {
          const startPos = open.start
          const endPos = pos.index + pos.match.length
          const openTag = open.openTag
          const closeTag = pos.match
          const innerContent = content.slice(startPos + openTag.length, pos.index)

          if (lastIndex < startPos) {
            result.push(content.slice(lastIndex, startPos))
          }

          if (innerContent.includes('\n\n')) {
            const protectedInner = innerContent.replace(/\n\n/g, () => {
              const ph = `__X_MD_PLACEHOLDER_${placeholderIndex++}__`
              placeholders.set(ph, '\n\n')
              return ph
            })
            result.push(openTag + protectedInner + closeTag)
          } else {
            result.push(openTag + innerContent + closeTag)
          }

          lastIndex = endPos
        }
      }
    }

    if (lastIndex < content.length) {
      result.push(content.slice(lastIndex))
    }

    return { protected: result.join(''), placeholders }
  }

  private restorePlaceholders(content: string, placeholders: Map<string, string>): string {
    if (placeholders.size === 0) {
      return content
    }
    return content.replace(/__X_MD_PLACEHOLDER_\d+__/g, (match) => placeholders.get(match) ?? match)
  }

  // 查找最后一个非空令牌（反向查找）
  private findLastNonEmptyToken(tokens: Token[]): Token | null {
    for (let i = tokens.length - 1; i >= 0; i--) {
      const token = tokens[i]

      // 检查列表项 (list -> items -> list_item)
      if (token!.type === 'list' && 'items' in token! && Array.isArray(token.items)) {
        for (let j = token.items.length - 1; j >= 0; j--) {
          const item = token.items[j]
          if ('tokens' in item && item.tokens && item.tokens.length > 0) {
            const found = this.findLastNonEmptyToken(item.tokens as Token[])
            if (found) return found
          }
        }
      }

      // 深度优先搜索：先检查嵌套令牌
      if ('tokens' in token! && token.tokens && token.tokens.length > 0) {
        const found = this.findLastNonEmptyToken(token.tokens as Token[])
        if (found) return found
      }

      // 检查是否为有效令牌且包含内容的令牌
      if (token!.type === TokenTypeMap.Text) {
        const textContent = TokenTypeMap.Text in token! ? token.text : ''
        // 跳过空文本令牌
        if (textContent.trim()) {
          return token!
        }
      } else if (token!.type === TokenTypeMap.Html || token!.type === TokenTypeMap.Tag) {
        return token!
      }
    }
    return null
  }

  /**
   * 查找token树中的最后一个文本令牌
   * 如果最后一个非空标记不是文本类型（例如 HTML 或不完整的组件），则返回 null。
   */
  private findLastTextToken(tokens: Token[]): Token | null {
    const lastNonEmptyToken = this.findLastNonEmptyToken(tokens)

    // 如果最后一个令牌不是文本类型，则不注入尾部，防止不完整的组件之前出现尾部
    if (!lastNonEmptyToken || lastNonEmptyToken.type !== TokenTypeMap.Text) {
      return null
    }

    return lastNonEmptyToken
  }

  public parse(content: string, parseOptions?: ParseOptions) {
    this.injectTail = parseOptions?.injectTail ?? false

    // 保护自定义标签，防止在解析过程中被修改
    if (this.options.protectCustomTagNewlines) {
      const { protected: protectedContent, placeholders } = this.protectCustomTags(content)
      const parsed = this.markdownInstance.parse(protectedContent) as string
      return this.restorePlaceholders(parsed, placeholders)
    }

    return this.markdownInstance.parse(content) as string
  }
}
