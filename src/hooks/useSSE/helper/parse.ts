/*
 * @Author: Xujianchen
 * @Date: 2026-03-30 19:45:07
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-03-31 11:47:01
 * @Description: 解析SSE数据流
 */
import type { SSEMessageType } from '@/hooks/useSSE/types'

export type DecodeLineTypeReturn = { event?: SSEMessageType; data?: string } | null

export type ParseSSEDataReturn = Record<string, any | DecodeLineTypeReturn> | null

// 解析SSE数据流
export const decodeLine = (line: string): DecodeLineTypeReturn => {
  if (line.startsWith('event:')) {
    return { event: line.slice(6).trim() as SSEMessageType }
  }
  if (line.startsWith('data:')) {
    return { data: line.slice(5).trim() }
  }
  return null
}

// 解析SSE数据块
export const parseSSEData = (text: string): ParseSSEDataReturn => {
  const lines = text.split('\n')
  let event: SSEMessageType | null = null
  let dataStr: string | undefined

  for (const line of lines) {
    const parsed = decodeLine(line)
    if (parsed?.event) {
      event = parsed.event
    }
    if (parsed?.data !== undefined) {
      dataStr = parsed.data
    }
  }

  if (dataStr) {
    try {
      const parsed = JSON.parse(dataStr)
      return {
        ...parsed,
        event: event as SSEMessageType,
      }
    } catch {
      return null
    }
  }

  // 没有 data: 行时，也返回 event 信息
  return { event }
}
