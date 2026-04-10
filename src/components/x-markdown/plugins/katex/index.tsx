import type {
  KatexOption,
  Token,
  Render,
  ILevel,
} from '@/components/x-markdown/plugins/katex/types'
import type { KatexOptions } from 'katex'
import katex from 'katex'
import 'katex/dist/katex.min.css'

const inlineRuleNonStandard =
  /^(?:\${1,2}([^$]{1,10000}?)\${1,2}|\\\(([\s\S]{1,10000}?)\\\)|\\\[((?:\\.|[^\\]){1,10000}?)\\\])/
const blockRule =
  /^(\${1,2})\n([\s\S]{1,10000}?)\n\1(?:\s*(?:\n|$))|^\\\[((?:\\.|[^\\]){1,10000}?)\\\]/

// FIXME: katex not support align*: https://github.com/KaTeX/KaTeX/issues/1007
const replaceAlign = (text: string) => {
  return text ? text.replace(/\{align\*\}/g, '{aligned}') : text
}

const createRenderer = (options: KatexOptions, newlineAfter: boolean) => {
  return (token: Token) =>
    katex.renderToString(token.text, {
      ...options,
      displayMode: token.displayMode,
    }) + (newlineAfter ? '\n' : '')
}

// display: inline-block公式
const inlineKatex = (renderer: Render, replaceAlignStart: boolean) => {
  return {
    name: 'inlineKatex',
    level: 'inline' as ILevel,
    start(src: string) {
      const dollarIndex = src.indexOf('$')
      const parenIndex = src.indexOf('\\(')
      const bracketIndex = src.indexOf('\\[')
      const indices = [dollarIndex, parenIndex, bracketIndex].filter((idx) => idx !== -1)

      return indices.length > 0 ? Math.min(...indices) : undefined
    },
    tokenizer(src: string) {
      const match = src.match(inlineRuleNonStandard)
      if (!match) return

      const rawText = (match[1] || match[2] || match[3] || '').trim()
      const text = replaceAlignStart ? replaceAlign(rawText) : rawText

      return {
        type: 'inlineKatex',
        raw: match[0],
        text,
        displayMode: true,
      }
    },
    renderer: (token: Token) => `<span class="inline-katex">${renderer(token)}</span>`,
  }
}

// display: block公式
const blockKatex = (renderer: Render, replaceAlignStart: boolean) => {
  return {
    name: 'blockKatex',
    level: 'block' as ILevel,
    tokenizer(src: string) {
      const match = src.match(blockRule)
      if (match) {
        let text = replaceAlign(match[2] || match[3]!.trim())
        if (replaceAlignStart) {
          text = replaceAlign(text)
        }
        return {
          type: 'blockKatex',
          raw: match[0],
          text,
          displayMode: true,
        }
      }
    },
    renderer,
  }
}

// 渲染公式
export const renderKatex = (options?: KatexOption) => {
  const { replaceAlignStart = true, katexOptions: customKatexOptions = {} } = options || {}

  const katexOptions = {
    output: 'html' as const,
    throwOnError: false,
    strict: false,
    ...customKatexOptions,
  }

  const inlineRenderer = createRenderer(katexOptions, true)
  const blockRenderer = createRenderer(katexOptions, true)
  return [
    inlineKatex(inlineRenderer, replaceAlignStart),
    blockKatex(blockRenderer, replaceAlignStart),
  ]
}

// 是否有katex内容
export const hasKatexContent = (content: string) => {
  return /\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\(|\\\[/.test(content)
}
