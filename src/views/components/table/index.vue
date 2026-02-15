<template>
  <el-card shadow="never">
    <Table
      ref="tableRef"
      :data="tableData"
      :columns="[
        { label: '姓名', prop: 'name' },
        { label: '性别', prop: 'gender' },
        { label: '年龄', prop: 'age' },
        {
          label: '状态',
          prop: 'status',
          tag: true,
          tagType: (row: ColumnProps) => (row.status === '正常' ? 'success' : 'warning'),
        },
        { label: '操作', prop: 'action', width: 220 },
      ]"
      @add="handleAdd"
      @row-click="handleAdd"
    >
      <template #action="{ row }">
        <el-space :size="12">
          <el-button link size="small" :icon="renderIcon({ name: 'view', size: 14 })"
            >预览</el-button
          >
          <el-button
            link
            size="small"
            type="primary"
            :icon="renderIcon({ name: 'form', type: IconTypeMap.Svg, size: 14 })"
            >编辑</el-button
          >
          <el-button
            link
            size="small"
            type="danger"
            :icon="renderIcon({ name: 'delete', size: 14 })"
            >删除</el-button
          >
        </el-space>
      </template>
    </Table>
  </el-card>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import type { ColumnProps } from '@/components/table/types'
import Table from '@/components/table/index.vue'

const tableRef = ref<InstanceType<typeof Table> | null>(null)
const tableData = [
  { name: '张三', gender: '男', age: 20, status: '正常' },
  { name: '李四', gender: '女', age: 22, status: '异常' },
  { name: '王五', gender: '男', age: 24, status: '异常' },
  { name: '赵六', gender: '女', age: 26, status: '异常' },
  { name: '王二', gender: '男', age: 28, status: '正常' },
]

const handleAdd = () => {
  console.log(tableRef.value)
}
</script>

<style scoped lang="scss">
:deep(.el-link) {
  margin-left: var(--app-spacing-small);
}

.edit {
  color: var(--el-color-primary);
}
.delete {
  color: var(--el-color-danger);
}
</style>
