/*
 * @Author: Xujianchen
 * @Date: 2026-03-30 19:45:07
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-03-30 20:27:08
 * @Description: 解析SSE数据流
 */

export interface SSEMessage {
  event?: string
  data?: any
  message?: string
  timestamp?: string
  [key: string]: any
}

// 解析SSE数据流
export const decodeLine = (line: string): { event?: string; data?: string } | null => {
  if (line.startsWith('event:')) {
    return { event: line.slice(6).trim() }
  }
  if (line.startsWith('data:')) {
    return { data: line.slice(5).trim() }
  }
  return null
}

// 解析SSE数据块
export const parseSSEData = (text: string): SSEMessage | null => {
  const lines = text.split('\n')
  let eventType = 'message'
  let dataStr: string | undefined

  for (const line of lines) {
    const parsed = decodeLine(line)
    if (parsed?.event) {
      eventType = parsed.event
    }
    if (parsed?.data !== undefined) {
      dataStr = parsed.data
    }
  }

  if (!dataStr) return null

  try {
    const parsed = JSON.parse(dataStr) as SSEMessage
    return {
      ...parsed,
      event: parsed.event ?? eventType
    }
  } catch {
    return null
  }
}
