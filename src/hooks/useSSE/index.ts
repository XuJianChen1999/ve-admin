import type { UseSSEOptions, UseSSEReturn, UseSSEStatusType, SSEStatusMapType } from '@/hooks/useSSE/types'
import { message } from '@/app/message'
import { parseSSEData } from './parse'

const baseURL = '/dev-api'
const tempToken = '..-xoIjrOQc'
const SSEStatusMap: SSEStatusMapType = {
  connecting: {
    text: '连接中',
    value: 'connecting',
  },
  connected: {
    text: '已连接',
    value: 'connected',
  },
  open: {
    text: '连接打开',
    value: 'open',
  },
  closed: {
    text: '连接关闭',
    value: 'closed',
  },
  error: {
    text: '连接错误',
    value: 'error',
  }
}

const useSSE = (options: UseSSEOptions): UseSSEReturn => {
  const status = ref<UseSSEStatusType>('closed')
  const error = ref<string | null>(null)
  const data = ref<string | null>(null)
  const eventData = ref<any | null>(null)
  const isConnecting = ref<boolean>(false)
  const isConnected = ref<boolean>(false)
  let controller: AbortController | null = null
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null

  // 连接SSE，开始请求数据
  const connect = async (body?: any) => {
    const currentStatus = status.value
    if ([SSEStatusMap.connecting.value, SSEStatusMap.open.value].includes(currentStatus)) {
      return
    }

    error.value = null
    status.value = SSEStatusMap.connecting.value
    isConnecting.value = true

    controller = new AbortController()

    try {
      const requestBody = body ?? options?.body

      const response = await fetch(baseURL + options.url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
          Authorization: `Bearer ${tempToken}`,
          clientId: '',
        },
        body: requestBody ? JSON.stringify(requestBody) : undefined,
        signal: controller.signal,
      })
      console.log(response);

      if (!response.ok) {
        message.error(`连接失败，状态码: ${response.status}`, { lightMode: true })
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      status.value = SSEStatusMap.connected.value as UseSSEStatusType
      isConnecting.value = false
      isConnected.value = true

      options?.callbacks?.onOpen?.(response)

      const stream = response.body
      if (!stream) {
        message.error('连接失败，响应体不是可读流', { lightMode: true })
        throw new Error('Response body is not a readable stream')
      }

      reader = stream.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      const onMessage = options?.callbacks?.onMessage?.(response)
      // 递归读取数据流
      const read = async () => {
        try {
          const { done, value } = await reader!.read()

          if (done) {
            status.value = 'closed'
            isConnected.value = false
            options?.callbacks?.onClose?.(new Event('close'))
            return
          }

          buffer += decoder.decode(value, { stream: true })

          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''

          const text = lines.join('\n')
          if (text.trim()) {
            console.log("原始数据:", JSON.stringify(text))
            const parsed = parseSSEData(text)
            if (parsed) {
              const { event: eventType, data: dataStr, message: msg } = parsed

              // 优先使用 data 字段，否则使用 message 字段
              const messageContent = dataStr ?? msg
              data.value = messageContent
              eventData.value = parsed

              const messageEvent = new MessageEvent(eventType ?? 'message', {
                data: messageContent
              })
              console.log("🚀 ~ read ~ messageEvent:", messageEvent)

              onMessage?.(messageEvent)
            }
          }

          read()
        } catch (err) {
          if ((err as Error).name === 'AbortError') {
            status.value = 'closed'
            isConnected.value = false
            options?.callbacks?.onClose?.(new Event('close'))
          } else {
            error.value = (err as Error).message
            status.value = 'error'
            isConnected.value = false
            options?.callbacks?.onError?.(new Event('error'))
          }
        }
      }

      read()
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        error.value = (err as Error).message
        status.value = SSEStatusMap.error.value
        isConnecting.value = false
        isConnected.value = false
        options?.callbacks?.onError?.(new Event('error'))
      }
    }
  }

  const disconnect = () => {
    if (controller) {
      controller.abort()
      controller = null
    }
    if (reader) {
      reader.releaseLock()
      reader = null
    }
    status.value = SSEStatusMap.closed.value
    isConnected.value = false
    isConnecting.value = false
  }

  const retry = async () => {
    disconnect()
    await connect()
  }

  return {
    status,
    error,
    isConnecting,
    isConnected,
    data,
    eventData,
    SSEStatusMap,
    connect,
    disconnect,
    retry,
  }
}

export default useSSE