import type { TailConfig } from '@/components/x-markdown/interface/stream'

/**
 * Resolve tail content from streaming.tail config
 * Returns the tail marker string (▋) or custom content from TailConfig
 */
export const resolveTailContent = (tail?: boolean | TailConfig): string | undefined => {
  if (!tail) return undefined

  if (typeof tail === 'boolean') {
    return tail ? '▋' : undefined
  }

  return tail.content ?? '▋'
}
