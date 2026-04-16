import type { XMarkdownProps } from '@/components/x-markdown/types'
import type { StreamCache } from '@/components/x-markdown/types/stream'
import { StreamCacheTokenType } from '@/components/x-markdown/types/stream'
import {
  getInitialCache,
  safeEncodeURIComponent,
  isInCodeBlock,
  recognizeHandlers,
  commitCache,
} from '@/components/x-markdown/helper/stream'

export const useStream = (config?: {
  streaming: XMarkdownProps['streaming']
  components?: XMarkdownProps['components']
}) => {
  const output = ref('')
  const cache = ref<StreamCache>(getInitialCache())

  const streaming = config?.streaming
  const components = config?.components || {}
  const incompleteMarkdownComponentMap = streaming?.incompleteMarkdownComponentMap || {
    link: 'link-skeleton',
    image: 'image-skeleton',
    table: 'table-skeleton',
  }

  const handleIncompleteMarkdown = (cacheVal: StreamCache): string | undefined => {
    const { token, pending } = cacheVal
    if (token === StreamCacheTokenType.Text) return

    if (token === StreamCacheTokenType.Image && pending === '!') return undefined

    if (token === StreamCacheTokenType.Table && pending.split('\n').length > 2) {
      return pending
    }

    const componentMap = incompleteMarkdownComponentMap
    const componentName = componentMap[token] || `incomplete-${token}`
    const encodedPending = safeEncodeURIComponent(pending)

    return components?.[componentName]
      ? `<${componentName} data-raw="${encodedPending}" />`
      : undefined
  }

  const processStreaming = (text: string): string => {
    if (!text) {
      output.value = ''
      cache.value = getInitialCache()
      return ''
    }

    const expectedPrefix = cache.value.completeMarkdown + cache.value.pending
    // Reset cache if input doesn't continue from previous state
    if (!text.startsWith(expectedPrefix)) {
      cache.value = getInitialCache()
    }

    const cacheVal = cache.value
    const chunk = text.slice(cacheVal.processedLength)
    if (!chunk) return ''

    cacheVal.processedLength += chunk.length
    for (const char of chunk) {
      cacheVal.pending += char
      const isContentInCodeBlock = isInCodeBlock(cacheVal.completeMarkdown + cacheVal.pending)
      if (isContentInCodeBlock) {
        commitCache(cacheVal)
        continue
      }
      if (cacheVal.token === StreamCacheTokenType.Text) {
        for (const handler of recognizeHandlers) handler.recognize(cacheVal)
      } else {
        const handler = recognizeHandlers.find((handler) => handler.tokenType === cacheVal.token)
        handler?.recognize(cacheVal)
        // After commit (e.g. list → Text), re-run all recognizers so pending (e.g. "`") becomes the new token (e.g. inline-code)
        const tokenAfterRecognize = cacheVal.token as StreamCacheTokenType
        if (tokenAfterRecognize === StreamCacheTokenType.Text) {
          for (const h of recognizeHandlers) h.recognize(cacheVal)
        }
      }

      if (cacheVal.token === StreamCacheTokenType.Text) {
        commitCache(cacheVal)
      }
    }

    const incompletePlaceholder = handleIncompleteMarkdown(cacheVal)
    output.value = cacheVal.completeMarkdown + (incompletePlaceholder || '')

    return output.value
  }

  return {
    output: computed(() => output.value),
    processStreaming,
  }
}

export default useStream
