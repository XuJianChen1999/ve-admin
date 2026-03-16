<!--
 * @Author: Xujianchen
 * @Date: 2026-02-26 15:40:01
 * @LastEditTime: 2026-02-27 09:25:27
 * @LastEditors: Xujianchen
 * @Description: 表格列扩展组件 selection || radio || index || expand || sort
-->
<template>
  <RenderExtraTableColumn :item="item" />
</template>

<script setup lang="tsx">
import type { ColumnProps } from '../../types'
import type { TableColumnExtraProps } from './types'

const props = withDefaults(defineProps<TableColumnExtraProps>(), {
  rowKey: 'id',
})

const slots = useSlots()

const selected = ref('')
const columnRenderMap: Record<string, (scope: any, item: any) => any> = {
  expand: (scope, item) => (item.render ? <item.render {...scope} /> : slots.expand?.(scope)),
  radio: (scope) => <el-radio v-model={selected.value} label={scope.row[props.rowKey]} />,
  sort: () => (
    <el-tag class="move">
      <icon name="drag" svg />
    </el-tag>
  ),
}

const RenderExtraTableColumn = ({ item }: { item: ColumnProps }) => {
  if (item.isShow === false) return null

  return (
    <el-table-column
      {...item}
      align={item.align ?? 'center'}
      reserve-selection={item.type === 'selection'}
    >
      {{
        default: (scope: any) => columnRenderMap[item.type!]?.(scope, item),
      }}
    </el-table-column>
  )
}
</script>
