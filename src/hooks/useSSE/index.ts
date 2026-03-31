import type {
  SSEStatusType,
  UseSSEOptions,
  UseSSEReturn,
  SSEMessageDataType,
  AskItemType,
  SSEMessageListItem,
} from '@/hooks/useSSE/types'
import { SSEStatusMap, SSEStatusEnum, SSEMessageEnum } from '@/hooks/useSSE/types/enum'
import { createReader } from './helper/reader'
import { createFetch } from './helper/fetch'

const useSSE = (options: UseSSEOptions): UseSSEReturn => {
  const status = ref<SSEStatusType>(SSEStatusEnum.Closed)
  const error = ref<string | null>(null)
  const data = ref<SSEMessageDataType | null>(null)
  const eventData = ref<SSEMessageDataType[]>([])
  const currentMessage = ref<SSEMessageDataType | null>(null) // 当前消息对象
  const messageList = ref<SSEMessageListItem[]>([]) // 所有消息对象列表
  let messageId = 0 // 累加id
  const askList = ref<AskItemType[]>([]) // 问答列表
  const isConnecting = ref<boolean>(false)
  const isConnected = ref<boolean>(false)
  const isDone = ref<boolean>(false)
  const isProcessing = ref<boolean>(false)
  let controller: AbortController | null = null
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null
  let stopWatch: (() => void) | null = null

  // 监听数据变化，flush: 'sync' 确保同步立即触发
  const startWatch = () => {
    stopWatch = watch(
      () => data.value,
      (newData) => {
        if (newData) {
          isProcessing.value = true
          currentMessage.value = newData

          const timestamp = new Date().toISOString()
          if (newData.data) {
            // 有data时，从eventData获取所有无data的项作为process，然后创建新项
            const processItems = eventData.value
              .filter((item) => !item.data)
              .map((item) => ({
                event: item.event,
                message: item.message,
                timestamp: item.timestamp || timestamp,
              }))
            messageList.value.push({
              id: ++messageId,
              message: newData.data,
              process: [...processItems, { event: newData.event, message: newData.message, timestamp }],
            })
            // 清空eventData，避免process重复累积
            eventData.value = []
          } else {
            // 无data时，添加到最后一个项的process数组
            const lastItem = messageList.value[messageList.value.length - 1]
            if (lastItem) {
              lastItem.process.push({ event: newData.event, message: newData.message, timestamp })
            }
          }

          isDone.value = !!newData?.data?.finalResponse
          isProcessing.value = false
        }
      },
      { flush: 'sync' }
    )
  }

  // 连接SSE，开始请求数据
  const connect = async (body?: any) => {
    // 重置数据
    data.value = null
    eventData.value = []
    currentMessage.value = null
    messageList.value = []
    messageId = 0
    askList.value = []
    // 只在发送时添加一次问题
    askList.value.push({ question: body?.message || '', event: SSEMessageEnum.UserAsk })
    startWatch()
    const currentStatus = status.value
    if ([SSEStatusMap.connecting.value, SSEStatusMap.open.value].includes(currentStatus)) {
      return
    }

    error.value = null
    status.value = SSEStatusMap.connecting.value
    isConnecting.value = true

    controller = new AbortController()

    try {
      const { response, reader: fetchReader } = await createFetch({
        url: options.url,
        body: body ?? options?.body,
        signal: controller.signal,
      })

      status.value = SSEStatusMap.connected.value
      isConnecting.value = false
      isConnected.value = true

      options?.callbacks?.onOpen?.(response)

      reader = fetchReader

      const onMessage = options?.callbacks?.onMessage?.(response)
      const { read } = createReader({
        reader,
        onData: (parsed) => {
          eventData.value.push(parsed)
          data.value = parsed
        },
        onMessage: (messageEvent) => {
          onMessage?.(messageEvent)
        },
        onClose: () => {
          status.value = SSEStatusEnum.Closed
          isConnected.value = false
          options?.callbacks?.onClose?.(new Event('close'))
        },
        onError: (errorMsg) => {
          error.value = errorMsg
          status.value = SSEStatusEnum.Error
          isConnected.value = false
          options?.callbacks?.onError?.(new Event('error'))
        },
      })

      await read()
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
    stopWatch?.()
    stopWatch = null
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
    isProcessing.value = false
    isDone.value = false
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
    isDone,
    isProcessing,
    data,
    eventData,
    currentMessage,
    messageList,
    askList,
    SSEStatusMap,
    connect,
    disconnect,
    retry,
  }
}

export default useSSE
