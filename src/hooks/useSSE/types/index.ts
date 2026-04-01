import { SSEStatusMap, SSEStatusEnum, SSEMessageEnum } from '@/hooks/useSSE/types/enum'

/* 回调函数 */
export type SSECallback = (event: MessageEvent) => void | Promise<void>

/* 状态 */
export type SSEStatusType = (typeof SSEStatusEnum)[keyof typeof SSEStatusEnum]

/* 消息类型 */
export type SSEMessageType = (typeof SSEMessageEnum)[keyof typeof SSEMessageEnum]

/* 解析结果类型 */
export type DecodeLineTypeReturn = { event?: SSEMessageType; data?: string } | null

/* 解析结果类型 */
export type ParseSSEDataReturn = Record<string, any | DecodeLineTypeReturn> | null

/* 问答列表 */
export type AskItemType = { question: string; event: SSEMessageEnum.UserAsk }

/* 事件回调 */
export interface UseSSECallbacks {
  onMessage: (event: Response) => SSECallback
  onError?: (event: Event) => SSECallback
  onOpen?: (response: Response) => SSECallback
  onClose?: (event: Event) => SSECallback
}

/* 参数 */
export interface UseSSEOptions {
  url: string // 接口地址
  body?: Record<string, any> // 请求体
  callbacks?: UseSSECallbacks // 事件回调
}

/* 返回值 */
export interface UseSSEReturn {
  status: Ref<SSEStatusType>
  error: Ref<string | null>
  isConnecting: Ref<boolean>
  isConnected: Ref<boolean>
  isDone: Ref<boolean>
  isProcessing: Ref<boolean>
  data: Ref<SSEMessageDataType | null> // 最新消息数据
  eventData: Ref<SSEMessageDataType[]> // 完整事件数据
  currentMessage: Ref<SSEMessageDataType | null> // 当前消息对象
  messageList: Ref<SSEMessageListItem[]> // 所有消息对象列表
  askList: Ref<AskItemType[]> // 问答列表
  SSEStatusMap: typeof SSEStatusMap
  connect: (body?: any) => void
  disconnect: () => void
  retry: () => Promise<void>
}

/* 消息数据结构 */
export type SSEMessageDataType = {
  event?: SSEMessageType
  message: string
  timestamp: string
  data?: any
}

/* process项数据结构（无data） */
export type SSEMessageProcessType = {
  event?: SSEMessageType
  message: string
  timestamp: string
}

/* 消息列表项（带process数组） */
export type SSEMessageListItem = {
  id: number
  message: string | any
  process: SSEMessageProcessType[]
}
