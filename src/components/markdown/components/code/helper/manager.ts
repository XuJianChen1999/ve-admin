/*
 * @Author: Xujianchen
 * @Date: 2026-04-01 08:57:01
 * @LastEditTime: 2026-04-01 17:12:13
 * @LastEditors: Xujianchen
 * @Description: shiki单例模式
 */
import type { HighlighterCore } from 'shiki/core'
import { createHighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'
import {
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from '@shikijs/transformers'
import { languageLoaders, themeLoaders } from './loader'

const plainTextGrammar = {
  name: 'text',
  scopeName: 'text.plain',
  displayName: 'Text',
  patterns: [],
  repository: {},
}

class Shiki {
  private static instance: Shiki
  private highlighter: HighlighterCore | null = null
  private initPromise: Promise<HighlighterCore> | null = null

  private constructor() {}

  public static getShikiInstance(): Shiki {
    if (!Shiki.instance) {
      Shiki.instance = new Shiki()
    }
    return Shiki.instance
  }

  public dispose() {
    this.highlighter?.dispose()
    this.highlighter = null
    this.initPromise = null
  }

  // 初始化Shiki
  async getHighlighter(): Promise<HighlighterCore> {
    if (this.highlighter) return this.highlighter

    if (!this.initPromise) {
      this.initPromise = (async () => {
        const engine = await createOnigurumaEngine(import('shiki/wasm'))
        this.highlighter = await createHighlighterCore({
          themes: [],
          langs: [plainTextGrammar],
          engine,
        })
        return this.highlighter
      })()
    }
    return this.initPromise
  }

  async render(
    code: string,
    lang: string,
    theme: string,
    enableLineNumbers?: boolean
  ): Promise<string> {
    const highlighter = await this.getHighlighter()

    // 加载主题
    if (!highlighter.getLoadedThemes().includes(theme)) {
      const themeLoader = themeLoaders[theme]
      if (themeLoader) {
        const mod = await themeLoader()
        await highlighter.loadTheme(mod.default || mod)
      }
    }

    // 加载语言
    if (!highlighter.getLoadedLanguages().includes(lang)) {
      // 特殊处理：如果是 text，直接跳过 (因为已内置)
      if (lang === 'text') {
      } else {
        const langLoader = languageLoaders[lang]
        if (langLoader) {
          try {
            const mod = await langLoader()
            await highlighter.loadLanguage(mod.default || mod)
          } catch (e) {
            console.warn(`[Shiki] Failed to load language "${lang}", fallback to text.`, e)
            lang = 'text'
          }
        } else {
          // 没有定义该语言的 loader
          lang = 'text'
        }
      }
    }

    // 双重保险：确保最终使用的 lang 确实已加载
    const safeLang = highlighter.getLoadedLanguages().includes(lang) ? lang : 'text'
    const shikiTransformers = [
      transformerNotationDiff(),
      transformerNotationErrorLevel(),
      transformerNotationFocus(),
      transformerNotationHighlight(),
      transformerNotationWordHighlight(),
    ]

    return highlighter.codeToHtml(code, {
      lang: safeLang,
      theme: theme,
      transformers: [
        ...(enableLineNumbers
          ? [
              {
                line(node: any, line: number) {
                  ;(this as any).addClassToHast(node, 'line')
                  node.properties['data-line'] = String(line)
                },
                pre(node: any) {
                  ;(this as any).addClassToHast(node, 'has-line-numbers')
                },
              },
            ]
          : []),

        ...shikiTransformers,
      ],
    })
  }
}

const shikiManager = Shiki.getShikiInstance()

export default shikiManager
