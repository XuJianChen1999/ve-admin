<!--
 * @Author: Xujianchen
 * @Date: 2026-03-03 10:56:21
 * @LastEditTime: 2026-03-04 15:26:16
 * @LastEditors: Xujianchen
 * @Description: 左侧节点面板
-->
<template>
  <slot>
    <div v-if="nodeList?.length" class="node-panel">
      <div
        v-for="item in nodeList"
        :key="item.text"
        :class="['node-panel__item flex', { 'is-disabled': item.disabled }]"
        @mousedown="nodeDragNode(item)"
      >
        <icon :name="item.icon" :svg="item.svg" :color="item.color" />
        <span class="node-panel__item-label" :style="{ color: item.color }">{{ item.text }}</span>
      </div>
    </div>
  </slot>
</template>

<script setup lang="ts">
import type LogicFlow from '@logicflow/core'
import type { NodeListType } from '../types'

interface NodePanelProps {
  nodes?: NodeListType[] | null
}

const props = withDefaults(defineProps<NodePanelProps>(), {
  nodes: null,
})

const lf = inject('lf') as LogicFlow

const properties = ref({
  a: 'efrwe',
  b: 'wewe',
})

const nodeList = computed<NodeListType[]>(() => {
  const { nodes } = props
  if (nodes && nodes.length > 0) {
    return nodes
  }

  return [
    { text: '选区', icon: 'select-zone', type: 'rect' },
    { text: '开始', icon: 'circle', type: 'circle' },
    { text: '结束', icon: 'end', type: 'circle' },
    { text: '回退', icon: 'enter', type: 'circle' },
    { text: '添加', icon: 'plus-circle', type: 'circle' },
    { text: '移除', icon: 'minus-circle', type: 'polygon', color: 'var(--el-color-danger)' },
    { text: '条件', icon: 'question-circle', type: 'diamond' },
  ].map((item) => ({ ...item, svg: true }))
})

const nodeDragNode = (item: NodeListType) => {
  const lfInstance = lf.value
  if (lfInstance) {
    lfInstance.dnd.startDrag({
      type: item.type,
      properties: unref(properties),
    })
  }
}
</script>

<style scoped lang="scss">
:deep(.node-panel__item.is-disabled) {
  .svg-icon {
    cursor: not-allowed !important;
  }
}

.node-panel {
  padding: var(--app-spacing-small);
  background-color: var(--el-bg-color);
  border-radius: var(--el-border-radius-base);
  box-shadow: 0 0 10px 1px rgb(228 224 219);
  &__item {
    justify-content: center;
    flex-direction: column;
    padding: 8px;
    border-radius: var(--el-border-radius-base);
    cursor: pointer;
    &:hover {
      background-color: var(--app-icon-hover-bg);
    }
    &-label {
      font-size: 12px;
      user-select: none;
      margin-top: 4px;
    }
    &.is-disabled {
      opacity: 0.4;
      cursor: not-allowed;
      background: none !important;
    }
  }
}
</style>
