import type { SSEMessageDataType, SSEMessageListItem } from '@/hooks/useSSE/types'

export interface ProcessOptions {
  newData: SSEMessageDataType
  messageList: Ref<SSEMessageListItem[]>
  eventData: Ref<SSEMessageDataType[]>
  processedEventIds: Set<string>
  messageId: { value: number }
  timestamp: string
}

/**
 * @description 处理SSE消息数据：
 * @tip - 有data时（最终结果）：更新或创建消息项
 * @tip - 无data时（思维链）：向placeholder的process追加思维链
 */
export const processSSEMessage = (options: ProcessOptions) => {
  const { newData, messageList, eventData, processedEventIds, messageId, timestamp } = options

  if (newData.data) {
    // 有data时，检查是否有placeholder项（空message）可以更新
    const lastItem = messageList.value[messageList.value.length - 1]
    if (lastItem && lastItem.message === '') {
      // 更新placeholder项
      lastItem.message = newData.data.finalResponse
      // 从eventData获取尚未加入process的思维链项（用processedEventIds去重）
      const processItems = eventData.value
        .filter((item) => !item.data)
        .map((item) => ({
          event: item.event,
          message: item.message,
          timestamp: item.timestamp || timestamp,
        }))
        .filter((item) => {
          const key = `${item.event}-${item.message}`
          if (processedEventIds.has(key)) return false
          processedEventIds.add(key)
          return true
        })
      lastItem.process.push(...processItems, {
        event: newData.event,
        message: '消息处理完成',
        timestamp,
      })
      // 清空eventData
      eventData.value = []
    } else {
      // 没有placeholder时，创建新项（兼容从未收到思维链直接收到最终结果的情况）
      const processItems = eventData.value
        .filter((item) => !item.data)
        .map((item) => ({
          event: item.event,
          message: item.message,
          timestamp: item.timestamp || timestamp,
        }))
      messageList.value.push({
        id: ++messageId.value,
        message: newData.data.finalResponse,
        process: [...processItems, { event: newData.event, message: '消息处理完成', timestamp }],
      })
      eventData.value = []
    }
  } else {
    // 无data时，如果messageList为空先创建一个空消息项
    let lastItem = messageList.value[messageList.value.length - 1]
    if (!lastItem) {
      lastItem = {
        id: ++messageId.value,
        message: '',
        process: [],
      }
      messageList.value.push(lastItem)
    }
    // 用eventId去重，避免同一条思维链被添加多次
    const eventKey = `${newData.event}-${newData.message}`
    if (!processedEventIds.has(eventKey)) {
      processedEventIds.add(eventKey)
      lastItem.process.push({
        event: newData.event,
        message: newData.message,
        timestamp,
      })
    }
  }
}
