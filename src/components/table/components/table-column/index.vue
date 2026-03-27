<template>
  <RenderTableColumn v-bind="column" />
</template>

<script setup lang="tsx" name="TableColumn">
import type { ColumnProps, RenderScope, HeaderRenderScope } from '@/components/table/types'
import type { TableColumnProps } from './types'
import {
  filterEnum,
  findItemNested,
  formatValue,
  handleProp,
  handleRowAccordingToProp,
} from '../../utils'

defineProps<TableColumnProps>()

const slots = useSlots()

const renderCellData = (item: ColumnProps, scope: RenderScope<any>) => {
  if (item.enum && item.fieldNames) {
    const findItem = findItemNested(
      item.enum,
      handleRowAccordingToProp(scope.row, item.prop!),
      item.fieldNames?.value
    )

    return findItem[item.fieldNames?.label]
  }

  return formatValue(handleRowAccordingToProp(scope.row, item.prop!))
}

const getTagType = (item: ColumnProps, scope: RenderScope<any>) => {
  return (
    filterEnum(
      handleRowAccordingToProp(scope.row, item.prop!),
      item.enum,
      item.fieldNames,
      'tag'
    ) || 'primary'
  )
}

const RenderTableColumn = (item: ColumnProps) => {
  return (
    <>
      {item.isShow && (
        <el-table-column
          {...item}
          align={item.align ?? 'center'}
          showOverflowTooltip={item.showOverflowTooltip}
        >
          {{
            default: (scope: RenderScope<any>) => {
              const slotName = item.prop ? handleProp(item.prop) : null
              const renderDefault = [
                {
                  condition: !!item._children,
                  render: () => item._children!.map((child) => RenderTableColumn(child)),
                },
                {
                  condition: !!item.render,
                  render: () => item.render!(scope),
                },
                {
                  condition: !!(slotName && slots[slotName]),
                  render: () => slots[slotName!]!(scope),
                },
                {
                  condition: !!item.tag,
                  render: () => (
                    <el-tag type={getTagType(item, scope)} size={item.tagSize || 'default'}>
                      {renderCellData(item, scope)}
                    </el-tag>
                  ),
                },
              ]
              const matched = renderDefault.find((s) => s.condition)

              return matched ? matched.render() : renderCellData(item, scope)
            },
            header: (scope: HeaderRenderScope<any>) => {
              const slotName = item.prop ? `${handleProp(item.prop)}Header` : null
              const renderHeader = [
                {
                  condition: !!item.headerRender,
                  render: () => item.headerRender!(scope),
                },
                {
                  condition: !!(slotName && slots[slotName]),
                  render: () => slots[slotName!]!(scope),
                },
              ]

              return renderHeader.find((s) => s.condition)?.render() ?? item.label
            },
          }}
        </el-table-column>
      )}
    </>
  )
}
</script>
