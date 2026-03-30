export type UseSSEStatusType = 'connecting' | 'connected' | 'open' | 'closed' | 'error'

export type SSECallback = (event: MessageEvent) => void | Promise<void>

export type SSEStatusMapType = Record<UseSSEStatusType, { text: string; value: UseSSEStatusType }>

// 事件回调
export interface UseSSECallbacks {
  onMessage: (event: Response) => SSECallback
  onError?: (event: Event) => SSECallback
  onOpen?: (response: Response) => SSECallback
  onClose?: (event: Event) => SSECallback
}

// SSE参数
export interface UseSSEOptions {
  url: string // 接口地址
  body?: Record<string, any> // 请求体
  callbacks?: UseSSECallbacks // 事件回调
}

// 返回值
export interface UseSSEReturn {
  status: Ref<UseSSEStatusType>
  error: Ref<string | null>
  isConnecting: Ref<boolean>
  isConnected: Ref<boolean>
  data: Ref<string | null> // 最新消息数据
  eventData: Ref<any | null> // 完整事件数据
  SSEStatusMap: SSEStatusMapType
  connect: (body?: any) => Promise<void>
  disconnect: () => void
  retry: () => Promise<void>
}