<!--
 * @Author: Xujianchen
 * @Date: 2026-03-19 06:23:04
 * @LastEditTime: 2026-03-20 09:56:40
 * @LastEditors: Xujianchen
 * @Description: 表格分页组件
-->
<template>
  <el-pagination
    v-model:current-page="bindValue.pageNum"
    v-model:page-size="bindValue.pageSize"
    :page-sizes="bindValue.pageSizes"
    :disabled="bindValue.disabled"
    :background="bindValue.background"
    :layout="bindValue.layout"
    :total="bindValue.total"
    @update:page-size="(val: number) => handleChange('pageSize', val)"
    @update:current-page="(val: number) => handleChange('pageNum', val)"
  >
  </el-pagination>
</template>

<script setup lang="ts">
import type { PaginationData } from './types'

const DefaultValue = {
  pageNum: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 30, 50],
  disabled: false,
  background: true,
  layout: 'total, sizes, prev, pager, next, jumper',
}

const modelValue = defineModel<PaginationData>({
  default: () => ({
    pageNum: 1,
    pageSize: 10,
    total: 0,
  }),
})
const emits = defineEmits<{
  (e: 'change', val: PaginationData): void
}>()

const bindValue = computed<PaginationData>({
  get: () => {
    return {
      ...DefaultValue,
      ...modelValue.value,
    }
  },
  set: (val) => {
    modelValue.value = val
  },
})

const handleChange = (prop: keyof PaginationData, val: number) => {
  bindValue.value = {
    ...bindValue.value,
    [prop]: val,
  }
  emits('change', bindValue.value)
}
</script>
