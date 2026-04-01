import { MarkdownContextKey } from '@/components/markdown/types/enum'

const useMarkdownContext = () => {
  const context = inject(MarkdownContextKey)
  if (!context) {
    throw new Error('useMarkdownContext must be used within a <MarkdownProvider>')
  }
  return context
}

export default useMarkdownContext
