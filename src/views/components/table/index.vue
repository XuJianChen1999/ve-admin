<template>
  <div>
    <el-link type="success" @click="$router.push('/excel/export-complex-table')">
      更多用法可查看excel菜单栏目，修改自Geeker Admin ProTable
    </el-link>
    <Table
      ref="tableRef"
      :data="tableData"
      :columns="columns"
      @add="handleAdd"
      @row-click="handleAdd"
      @search="search"
      @reset="reset"
    >
      <template #action>
        <el-space :size="12">
          <el-button link size="small" :icon="renderIcon({ name: 'view', size: 14 })"
            >预览</el-button
          >
          <el-button
            link
            size="small"
            type="primary"
            :icon="renderIcon({ name: 'form', svg: true, size: 14 })"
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
  </div>
</template>

<script setup lang="tsx">
import { renderIcon } from '@/app/render'
import type { ColumnProps } from '@/components/table/types'
import Table from '@/components/table/index.vue'

const tableRef = ref<InstanceType<typeof Table> | null>(null)
const tableData = [
  { name: '张三', gender: '男', age: 20, status: 1 },
  { name: '李四', gender: '女', age: 22, status: 2 },
  { name: '王五', gender: '男', age: 24, status: 3 },
  { name: '赵六', gender: '女', age: 26, status: 1 },
  { name: '王二', gender: '男', age: 28, status: 2 },
]
const columns: ColumnProps[] = [
  {
    label: '姓名',
    prop: 'name',
    search: {
      el: 'input',
      props: {
        placeholder: '请输入姓名',
      },
      renderLabel: () => {
        return <el-tag type="primary">自定义</el-tag>
      },
    },
  },
  { label: '性别', prop: 'gender' },
  {
    label: '年龄',
    prop: 'age',
    search: {
      el: 'select',
      props: {
        options: [
          { label: '20岁以下', value: 1 },
          { label: '20岁以上', value: 2 },
        ],
      },
    },
  },
  {
    label: '状态',
    prop: 'status',
    tag: true,
    enum: [
      { label: '正常', value: 1, tagType: 'primary' },
      { label: '监控中', value: 2, tagType: 'warning' },
      { label: '已冻结', value: 3, tagType: 'danger' },
    ],
    fieldNames: { label: 'label', value: 'value' },
  },
  { label: '操作', prop: 'action', width: 220 },
]

const search = (value: any) => {
  console.log(value)
}

const reset = (value: any) => {
  console.log(value)
  console.log(tableRef.value)
}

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
