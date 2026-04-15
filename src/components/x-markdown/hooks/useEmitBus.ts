import { EMIT_NAMES } from '@/components/x-markdown/types/emit'
import bus from '@/utils/bus'

export type EmitName = (typeof EMIT_NAMES)[keyof typeof EMIT_NAMES]

/** 通知事件到 mitt（无需 emit 依赖） */
export const notify = (emitName: EmitName, ...args: any[]) => {
  bus.emit(emitName, args[0])
}

export const useEmitBus = (emit?: Function) => {
  const offs: Array<() => void> = []

  /** 触发父组件的 @event 监听（defineEmits），同时广播到 mitt */
  const dispatch = (emitName: EmitName, ...args: any[]) => {
    emit && emit.call(null, emitName, ...args)
    bus.emit(emitName, args[0])
  }

  /** 批量订阅 mitt 事件，自动销毁 */
  const onBatch = (handlerMap: Partial<Record<EmitName, (data: any) => void>>) => {
    for (const [name, handler] of Object.entries(handlerMap) as [EmitName, (data: any) => void][]) {
      if (handler) {
        bus.on(name, handler)
        offs.push(() => bus.off(name, handler))
      }
    }
  }

  const on = (emitName: EmitName, handler: (data: any) => void) => {
    bus.on(emitName, handler)
    offs.push(() => bus.off(emitName, handler))
  }

  onScopeDispose(() => {
    offs.forEach((off) => off())
    offs.length = 0
  })

  return {
    dispatch,
    onBatch,
    on,
  }
}
