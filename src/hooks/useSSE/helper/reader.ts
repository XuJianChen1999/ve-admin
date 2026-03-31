import type { ParseSSEDataReturn } from '@/hooks/useSSE/types'
import { parseSSEData } from '@/hooks/useSSE/helper/parse'

export interface ReaderOptions {
  reader: ReadableStreamDefaultReader<Uint8Array>
  onMessage?: (event: MessageEvent) => void
  onClose?: () => void
  onError?: (error: string) => void
  onData?: (data: any) => void
}

export const createReader = (options: ReaderOptions) => {
  const { reader, onMessage, onClose, onError, onData } = options
  const decoder = new TextDecoder()
  let buffer = ''

  const read = async (): Promise<void> => {
    try {
      const { done, value } = await reader.read()

      if (done) {
        onClose?.()
        return
      }

      buffer += decoder.decode(value, { stream: true })

      // 按空行分割多个事件
      const events = buffer.split('\n\n')
      buffer = events.pop() ?? ''

      for (const text of events) {
        if (text.trim()) {
          const parsed: ParseSSEDataReturn | null = parseSSEData(text)
          if (parsed) {
            onData?.(parsed)

            const messageEvent = new MessageEvent(parsed.event ?? 'message', {
              data: parsed,
            })

            onMessage?.(messageEvent)
          }
        }
      }

      await read()
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        onClose?.()
      } else {
        onError?.((err as Error).message)
      }
    }
  }

  return { read }
}
