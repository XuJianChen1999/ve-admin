import type { HighlightOptions } from '@/components/x-markdown/interface/code'
import { escapeCodeHtml } from '@/components/x-markdown/helper/escape'
import { mermaidGrammar } from 'lowlight-mermaid'
import hljs from 'highlight.js/lib/core'

export const highlightCode = (options: HighlightOptions): string => {
  const { code, language, enableHighlight = true } = options
  const normalCode = escapeCodeHtml(code || '')

  if (!code) {
    return normalCode
  }

  // 如果不需要高亮，直接返回转义后的原始代码
  if (!enableHighlight || !language) {
    return normalCode
  }

  try {
    if (!hljs.getLanguage(language)) {
      return normalCode
    }

    const trimmedCode = code.replace(/\n$/, '')
    const result = hljs.highlight(trimmedCode, { language, ignoreIllegals: true })

    // mermaid 语言不添加 line-marker（不显示行号）
    if (language === 'mermaid') {
      return result.value
    }

    // 按行分割，添加 line-marker class 用于行号显示
    return result.value
      .split('\n')
      .map((line) => `<span class="line-marker">${line}</span>`)
      .join('\n')
  } catch {
    return normalCode
  }
}

type LanguageModule = keyof typeof languageModules

const languageModules = {
  javascript: () => import('highlight.js/lib/languages/javascript'),
  typescript: () => import('highlight.js/lib/languages/typescript'),
  python: () => import('highlight.js/lib/languages/python'),
  css: () => import('highlight.js/lib/languages/css'),
  xml: () => import('highlight.js/lib/languages/xml'),
  json: () => import('highlight.js/lib/languages/json'),
  bash: () => import('highlight.js/lib/languages/bash'),
  markdown: () => import('highlight.js/lib/languages/markdown'),
  sql: () => import('highlight.js/lib/languages/sql'),
  yaml: () => import('highlight.js/lib/languages/yaml'),
  java: () => import('highlight.js/lib/languages/java'),
  go: () => import('highlight.js/lib/languages/go'),
  rust: () => import('highlight.js/lib/languages/rust'),
  php: () => import('highlight.js/lib/languages/php'),
  ruby: () => import('highlight.js/lib/languages/ruby'),
  csharp: () => import('highlight.js/lib/languages/csharp'),
  cpp: () => import('highlight.js/lib/languages/cpp'),
  swift: () => import('highlight.js/lib/languages/swift'),
  kotlin: () => import('highlight.js/lib/languages/kotlin'),
  scala: () => import('highlight.js/lib/languages/scala'),
  dart: () => import('highlight.js/lib/languages/dart'),
  less: () => import('highlight.js/lib/languages/less'),
  scss: () => import('highlight.js/lib/languages/scss'),
  stylus: () => import('highlight.js/lib/languages/stylus'),
}

const languageAliases: Partial<Record<LanguageModule, string[]>> = {
  javascript: ['js', 'jsx'],
  typescript: ['ts', 'tsx'],
  python: ['py', 'python'],
  xml: ['html', 'svg'],
  bash: ['shell', 'sh'],
  markdown: ['md'],
  yaml: ['yml'],
  ruby: ['rb'],
  csharp: ['cs'],
  cpp: ['c', 'c++'],
}

let languagesRegistered: Promise<void> | null = null

export const registerHighlightLanguages = () => {
  if (languagesRegistered) {
    return languagesRegistered
  }

  languagesRegistered = (async () => {
    // 先注册 JavaScript 等核心语言
    for (const [lang, importer] of Object.entries(languageModules)) {
      try {
        const module = await importer()
        const mod = module.default
        hljs.registerLanguage(lang, mod)
        const aliases = languageAliases[lang as LanguageModule]

        if (aliases) {
          aliases.forEach((alias) => {
            hljs.registerLanguage(alias, mod)
          })
        }
      } catch (err) {
        console.error(`Failed to register language: ${lang}`, err)
      }
    }

    // 最后注册 mermaid
    hljs.registerLanguage('mermaid', mermaidGrammar)
  })()

  return languagesRegistered
}
