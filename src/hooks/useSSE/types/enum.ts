import type { SSEStatusType } from '@/hooks/useSSE/types/index'

export enum SSEStatusEnum {
  Connecting = 'connecting',
  Connected = 'connected',
  Open = 'open',
  Closed = 'closed',
  Error = 'error',
}

export enum SSEMessageEnum {
  UserAsk = 'USER_ASK',
  ConnectionEstablished = 'CONNECTION_ESTABLISHED',
  IntentDetectionStarted = 'INTENT_DETECTION_STARTED',
  ProcessingCompleted = 'PROCESSING_COMPLETED',
}

export const SSEStatusMap: Record<SSEStatusType, { text: string; value: SSEStatusType }> = {
  [SSEStatusEnum.Connecting]: {
    text: '连接中',
    value: SSEStatusEnum.Connecting,
  },
  [SSEStatusEnum.Connected]: {
    text: '已连接',
    value: SSEStatusEnum.Connected,
  },
  [SSEStatusEnum.Open]: {
    text: '连接打开',
    value: SSEStatusEnum.Open,
  },
  [SSEStatusEnum.Closed]: {
    text: '连接已关闭',
    value: SSEStatusEnum.Closed,
  },
  [SSEStatusEnum.Error]: {
    text: '连接错误',
    value: SSEStatusEnum.Error,
  },
}

export const SSEMessageMap: Record<SSEMessageEnum, { text: string; value: SSEMessageEnum }> = {
  [SSEMessageEnum.UserAsk]: {
    text: '用户提问',
    value: SSEMessageEnum.UserAsk,
  },
  [SSEMessageEnum.ConnectionEstablished]: {
    text: '连接已建立',
    value: SSEMessageEnum.ConnectionEstablished,
  },
  [SSEMessageEnum.IntentDetectionStarted]: {
    text: '处理用户消息',
    value: SSEMessageEnum.IntentDetectionStarted,
  },
  [SSEMessageEnum.ProcessingCompleted]: {
    text: '处理完成',
    value: SSEMessageEnum.ProcessingCompleted,
  },
}
