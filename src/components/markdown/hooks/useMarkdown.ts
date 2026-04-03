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
  // 打字机进度：block id -> 当前显示到的字符位置
  const typingProgress = new Map<string, number>()
  const typingTimers: Map<string, ReturnType<typeof setInterval>> = new Map()
  const TYPING_SPEED = 15
  // 当前正在打字机效果的block id，用于触发更新
  const currentTypingBlockId = ref<string>('')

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
    const blockId = block.id || `${blockType}-${index}`

    // 计算当前block应该显示的content（打字机效果）
    // 无条件访问 currentTypingBlockId.value 以建立响应式依赖
    void currentTypingBlockId.value
    let displayContent = block.content
    if (props.isStreaming) {
      const progress = typingProgress.get(blockId) || 0
      displayContent = block.content.slice(0, progress)
    }

    const result: Record<string, any> = {
      ...p,
      ...specificConfig,
      content: displayContent,
      id: block.id || blockId,
    }

    if (blockType === MarkdownBlockTypeEnum.Code) {
      result.lang = block.lang
    }
    if (blockType === MarkdownBlockTypeEnum.Html) {
      result.isCursor = p.isStreaming && index === parsedBlocks.value.length - 1
    }

    return result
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

  // 对单个block的content进行打字机效果
  const typeBlockContent = (
    block: ParseMarkdownBlock,
    onComplete?: () => void
  ) => {
    const blockId = block.id || `block-${Math.random()}`
    const targetLength = block.content.length

    // 清除该block之前的定时器
    const existingTimer = typingTimers.get(blockId)
    if (existingTimer) {
      clearInterval(existingTimer)
      typingTimers.delete(blockId)
    }

    // 将block添加到显示列表（开始打字时显示）
    const existingIndex = parsedBlocks.value.findIndex((b) => b.id === block.id)
    if (existingIndex === -1) {
      parsedBlocks.value.push({ ...block })
    }

    // 初始化进度为0
    typingProgress.set(blockId, 0)
    currentTypingBlockId.value = blockId

    let currentLength = 0
    const timer = setInterval(() => {
      currentLength++
      typingProgress.set(blockId, currentLength)
      // 改变currentTypingBlockId触发Vue重新渲染
      currentTypingBlockId.value = blockId + '-' + currentLength

      if (currentLength >= targetLength) {
        clearInterval(timer)
        typingTimers.delete(blockId)
        onComplete?.()
      }
    }, TYPING_SPEED)

    typingTimers.set(blockId, timer)
  }

  // 清除所有打字机定时器
  const clearAllTypingTimers = () => {
    typingTimers.forEach((timer) => clearInterval(timer))
    typingTimers.clear()
    typingProgress.clear()
    currentTypingBlockId.value = ''
  }

  watch(
    () => props.content,
    async (content) => {
      clearAllTypingTimers()

      if (!content) {
        parsedBlocks.value = []
        return
      }

      // 先完整解析markdown
      const blocks = await parseMarkdown(content)

      if (!props.isStreaming) {
        parsedBlocks.value = blocks
        return
      }

      // 流式场景：parsedBlocks初始为空，block在开始打字时才添加显示
      parsedBlocks.value = []

      const typeBlocksSequentially = (index: number) => {
        if (index >= blocks.length) return

        const targetBlock = blocks[index]
        if (!targetBlock) return

        typeBlockContent(targetBlock, () => {
          // 当前block完成后再开始下一个
          typeBlocksSequentially(index + 1)
        })
      }

      // 开始第一个block的打字机效果
      typeBlocksSequentially(0)
    },
    { immediate: true }
  )

  return {
    md,
    parsedBlocks,
    currentTypingBlockId,
    getComponent,
    getComponentSlots,
    getComponentProps,
    parseMarkdown,
  }
}

export default useMarkdown
