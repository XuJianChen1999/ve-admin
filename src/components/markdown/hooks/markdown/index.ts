import type { MarkdownProps, ParseMarkdownBlock } from '@/components/markdown/types'
import { MarkdownBlockTypeEnum } from '@/components/markdown/types/enum'

const componentMap: Record<string, Component> = {
  [MarkdownBlockTypeEnum.Code]: defineAsyncComponent(
    () => import('@/components/markdown/components/code/index.vue')
  ),
  [MarkdownBlockTypeEnum.Mermaid]: defineAsyncComponent(
    () => import('@/components/markdown/components/mermaid/index.vue')
  ),
  [MarkdownBlockTypeEnum.Katex]: defineAsyncComponent(
    () => import('@/components/markdown/components/katex/index.vue')
  ),
  [MarkdownBlockTypeEnum.Html]: defineAsyncComponent(
    () => import('@/components/markdown/components/html/index.vue')
  ),
}
const componentSlots: Record<string, Array<{ external: string; internal: string }>> = {
  [MarkdownBlockTypeEnum.Code]: [{ external: 'code-header', internal: 'header' }],
  [MarkdownBlockTypeEnum.Mermaid]: [{ external: 'mermaid-toolbar', internal: 'toolbar' }],
  [MarkdownBlockTypeEnum.Katex]: [{ external: 'katex-display', internal: 'default' }],
}

let md: any = null
let mdPromise: Promise<any> | null = null

const getMd = () => {
  if (md) return Promise.resolve(md)
  if (!mdPromise) {
    mdPromise = (async () => {
      const MarkdownIt = (await import('markdown-it')).default
      const markdownItKatex = (await import('@iktakahiro/markdown-it-katex')).default
      md = new MarkdownIt({ html: true, linkify: true, breaks: true })
      md.use(markdownItKatex, { errorColor: '#f00' })
      return md
    })()
  }
  return mdPromise
}

const useMarkdown = (props: MarkdownProps) => {
  const parsedBlocks = ref<ParseMarkdownBlock[]>([])

  // 获取组件
  const getComponent = (type: string): Component => {
    return componentMap[type] ?? componentMap[MarkdownBlockTypeEnum.Html]!
  }

  // 组件slots
  const getComponentSlots = (blockType: string, slots: Record<string, any>) => {
    const configs = componentSlots[blockType] || []
    return configs.filter((config) => !!slots[config.external])
  }

  // 组件props
  const getComponentProps = (block: ParseMarkdownBlock, index: number): Record<string, any> => {
    const p = props
    const blockType = block.type
    const configKey = `${blockType}Config`
    const specificConfig = (p as Record<string, any>)[configKey] || {}

    return {
      ...p,
      ...specificConfig,
      content: block.content,
      id: block.id || `${blockType}-${index}`,
      ...(blockType === MarkdownBlockTypeEnum.Code ? { lang: block.lang } : {}),
      ...(blockType === MarkdownBlockTypeEnum.Html
        ? {
            isCursor: p.isStreaming && index === parsedBlocks.value.length - 1,
          }
        : {}),
    }
  }

  // 加载css
  const loadCss = async () => {
    await import('github-markdown-css/github-markdown.css')
  }

  // 解析markdown，拆分为不同的块
  const parseMarkdown = async (content: string): Promise<ParseMarkdownBlock[]> => {
    const mdInstance = await getMd()
    const tokens = mdInstance.parse(content, {})
    const blocks = []
    let htmlTokenBuffer: typeof tokens = []

    const pushHtmlBlock = () => {
      if (htmlTokenBuffer.length === 0) return

      const html = mdInstance.renderer.render(htmlTokenBuffer, mdInstance.options, {})
      blocks.push({
        type: MarkdownBlockTypeEnum.Html,
        content: html,
        id: `html-${blocks.length}-${html.length}`,
      })
      htmlTokenBuffer = []
    }

    for (const token of tokens) {
      if (token.type === 'fence') {
        pushHtmlBlock()
        const isMermaid = token.info.trim() === MarkdownBlockTypeEnum.Mermaid

        blocks.push({
          type: isMermaid ? MarkdownBlockTypeEnum.Mermaid : MarkdownBlockTypeEnum.Code,
          content: token.content,
          lang: token.info.trim(),
          id: `${token.type}-${blocks.length}`,
        })
        continue
      }

      if (token.type === 'math_block') {
        pushHtmlBlock()
        blocks.push({
          type: MarkdownBlockTypeEnum.Katex,
          content: token.content,
          id: `katex-${blocks.length}`,
        })
        continue
      }
      htmlTokenBuffer.push(token)
    }
    pushHtmlBlock()

    return blocks
  }

  onMounted(() => loadCss())

  watch(
    () => props.content,
    async (content) => {
      parsedBlocks.value = await parseMarkdown(content!)
    },
    { immediate: true }
  )

  return {
    md,
    parsedBlocks,
    getComponent,
    getComponentSlots,
    getComponentProps,
    parseMarkdown,
  }
}

export default useMarkdown
