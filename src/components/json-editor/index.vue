<!--
 * @Author: Xujianchen
 * @Date: 2026-02-04 10:00:49
 * @LastEditTime: 2026-02-04 10:41:03
 * @LastEditors: Xujianchen
 * @Description: json编辑器组件
-->
<template>
  <vue-json-pretty
    v-bind="bindValue"
    v-model:data="modelValue"
    @node-click="(node: NodeData) => emits('node-click', node)"
    @node-mouseover="(node: NodeData) => emits('node-mouseover', node)"
    @brackets-click="(payload) => emits('brackets-click', payload)"
    @icon-click="(payload) => emits('icon-click', payload)"
    @selected-change="handleSelectedChange"
  >
    <template v-for="(_, name) in $slots" #[name]="scopedData">
      <slot :name="name" v-bind="scopedData" />
    </template>
  </vue-json-pretty>
</template>

<script setup lang="ts">
import VueJsonPretty from 'vue-json-pretty'
import { useConfigStore } from '@/stores/modules/config'
import 'vue-json-pretty/lib/styles.css'

export type ModelValueType = string | number | boolean | unknown[] | Record<string, unknown> | null

export interface NodeData {
  id: number
  content: string | number | null | boolean
  level: number
  path: string
  key?: string
  index?: number
  showComma: boolean
  length: number
  type:
    | 'content'
    | 'objectStart'
    | 'objectEnd'
    | 'objectCollapsed'
    | 'arrayStart'
    | 'arrayEnd'
    | 'arrayCollapsed'
}
export interface ClickPayload {
  collapsed: boolean
  node: NodeData
}

const modelValue = defineModel<ModelValueType>({ default: () => ({}) })
const emits = defineEmits<{
  (e: 'node-click', node: NodeData): void
  (e: 'node-mouseover', node: NodeData): void
  (e: 'brackets-click', payload: ClickPayload): void
  (e: 'icon-click', payload: ClickPayload): void
  (e: 'selected-change', node: NodeData): void
}>()

const attrs = useAttrs()
const configStore = useConfigStore()

const bindValue = computed(() => ({
  theme: configStore.config.theme,
  ...attrs,
}))

const handleSelectedChange = (...rest: any) => {
  emits('selected-change', rest)
}
</script>
