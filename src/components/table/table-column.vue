<template>
  <RenderTableColumn v-bind="column" />
</template>

<script setup lang="tsx">
import { isArray } from '@/utils/type'
import type { ColumnProps, ColumnScope, HeaderColumnScope } from './types'

defineProps<{ column: ColumnProps }>()

const slots = useSlots()

// 格式化数据，处理数组、null、undefined 等情况
const formatValue = (value: any) => {
  if (isArray(value)) return value.length ? value.join(' / ') : '--'
  return value ?? '--'
}

// 处理 prop 为多级嵌套的情况，返回的数据 (列如: prop: user.name)
const handleRowAccordingToProp = (row: { [key: string]: any }, prop: string) => {
  if (!prop.includes('.')) return row[prop] ?? '--'

  prop.split('.').forEach((item) => (row = row[item] ?? '--'))
  return row
}

// prop为多级嵌套时，返回最后一级 prop
const handleProp = (prop: string) => {
  const propArr = prop.split('.')
  if (propArr.length == 1) return prop
  return propArr[propArr.length - 1]
}

const renderCellData = (item: ColumnProps, scope: ColumnScope<any>) => {
  return formatValue(handleRowAccordingToProp(scope.row, item.prop!))
}

const RenderTableColumn = (item: ColumnProps) => {
  const { children, show, ...rest } = item

  return (
    <>
      {item.show && (
        <el-table-column {...rest}>
          {{
            default: (scope: ColumnScope<any>) => {
              if (children && children.length > 0) {
                return children.map((child: ColumnProps) => RenderTableColumn(child))
              }
              if (item.render) {
                return item.render(scope)
              }
              if (item.prop && slots[handleProp(item.prop)!]) {
                return slots[handleProp(item.prop)!]?.(scope)
              }
              if (item.tag) {
                return <el-tag>{renderCellData(item, scope)}</el-tag>
              }
              return renderCellData(item, scope)
            },
            header: (scope: HeaderColumnScope<any>) => {
              if (item.headerRender) return item.headerRender(scope)
              if (item.prop && slots[`${handleProp(item.prop)}Header`])
                return slots[`${handleProp(item.prop)}Header`]!(scope)
              return item.label
            },
          }}
        </el-table-column>
      )}
    </>
  )
}
</script>
