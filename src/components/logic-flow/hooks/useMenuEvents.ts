/*
 * @Author: Xujianchen
 * @Date: 2026-03-19 05:46:11
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-01 21:58:35
 * @Description: 注册右键菜单事件
 */
import { isString } from '@/utils/type'
import { ElMessageBox } from 'element-plus'
import type { MessageBoxInputData } from 'element-plus'
import type { ContextMenuProps, ContextMenuEmits } from '../components/context-menu.vue'
import type LogicFlow from '@logicflow/core'

export interface UseMenuEventsReturn {
  handleDelete: () => void
  handleCopy: () => void
  handleEditOrAdd: (command: 'edit' | 'add') => void
}

/**
 * @description 注册右键菜单事件
 
 * @param {ContextMenuProps} props 右键菜单参数
 * @param {Function} emits 事件触发函数
 * @returns {any}
 */
export const useMenuEvents = (props: ContextMenuProps, emits: ContextMenuEmits): UseMenuEventsReturn => {
  const lf = inject('lf') as LogicFlow

  // 删除
  const handleDelete = () => {
    const { data } = props
    if (!lf.value || !data) return

    const { id, sourceNodeId } = data
    // 如果有 sourceNodeId 说明是边，否则是节点
    sourceNodeId ? lf.value?.deleteEdge(id) : lf.value?.deleteNode(id)
    emits('delete')
  }

  // 复制
  const handleCopy = () => {
    const { data } = props
    if (lf.value && data?.id) {
      lf.value.cloneNode(data.id)
      emits('copy', data)
    }
  }

  // 编辑&新增文本
  const handleEditOrAdd = async (command: 'edit' | 'add') => {
    const { data } = props
    if (!lf.value || !data) return

    const { id, text } = data
    const oldText = isString(text) ? text : text?.value || ''
    const title = command === 'edit' ? '编辑' : '新增'
    const actionFn = command === 'edit' ? lf?.updateText : lf?.addText
    try {
      const { value } = (await ElMessageBox.prompt('请输入文本内容', `${title}文本`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputValue: oldText,
        autofocus: false,
      })) as MessageBoxInputData

      if (value) {
        actionFn(id, value)
        emits(command as keyof ContextMenuEmits, { id, text: value })
      }
    } catch {}
  }

  return {
    handleDelete,
    handleCopy,
    handleEditOrAdd,
  }
}

export default useMenuEvents
