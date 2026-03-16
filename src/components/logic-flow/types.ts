import { LogicFlow } from '@logicflow/core'
import type { ContextMenuItem } from '@/components/context-menu/index.vue'

type LoginFlowPoint = {
  x?: number
  y?: number
}

type LoginFlowText = LoginFlowPoint & {
  x?: number
  y?: number
  value: string
}

// node-panel组件
export type NodeListType = {
  text: string
  type: string
  icon?: string
  svg?: boolean
  disabled?: boolean
  color?: string
}

// control组件
export type ControlItem = {
  text?: string
  icon?: string
  svg?: boolean
  size?: number
  disabled?: boolean
  color?: string
  key?: string
}

// node节点
export type LogicFlowNode = {
  id?: string
  type?: string
  x?: number
  y?: number
  text?: LoginFlowText
  properties?: Record<string, any>
  [key: string]: any
}

// edge边
export type LogicFlowEdge = {
  id?: string
  type?: string
  sourceNodeId?: string
  targetNodeId?: string
  text?: LoginFlowText
  startPoint?: LoginFlowPoint
  endPoint?: LoginFlowPoint
  pointsList?: LoginFlowPoint[]
  properties?: Record<string, any>
  [key: string]: any
}

// 渲染流程图数据
export interface LogicFlowData {
  nodes: LogicFlow.NodeData[]
  edges: LogicFlow.EdgeData[]
}

// 组件props
export interface LogicFlowProps {
  config?: Partial<Omit<LogicFlow.Options, 'container'>>
  plugins?: any[]
  model?: LogicFlowData
  nodes?: NodeListType[] | null
  controls?: ControlItem[] | null
  menus?: ContextMenuItem[]
  darkTheme?: Partial<LogicFlow.Theme>
  lightTheme?: Partial<LogicFlow.Theme>
}
