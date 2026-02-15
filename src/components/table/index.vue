<!--
 * @Author: Xujianchen
 * @Date: 2026-02-09 16:26:27
 * @LastEditTime: 2026-02-13 14:35:11
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div class="table-box">
    <el-row v-if="showAction" class="table-action" :gutter="0">
      <el-col :lg="12">
        <slot name="table-left">
          <el-button
            type="primary"
            :icon="renderIcon({ name: 'plus-circle', type: IconTypeMap.Svg })"
            @click="emits('add')"
            >新增</el-button
          >
        </slot>
      </el-col>
      <el-col :lg="12">
        <div class="right">
          <slot name="table-right">
            <el-space :size="10">
              <div class="icon-box border" @click="emits('refresh')">
                <icon name="reload" svg />
              </div>
              <div class="icon-box border" @click="emits('print')">
                <icon name="print" svg />
              </div>
              <div class="icon-box border" @click="emits('download')">
                <icon name="download" svg />
              </div>
            </el-space>
          </slot>
        </div>
      </el-col>
    </el-row>
    <el-table
      :ref="
        (exposed: TableInstance) => useAutoExposed<TableInstance, TableInstance>(instance, exposed)
      "
      :data="data"
      v-bind="bindValue"
      style="width: 100%"
    >
      <template v-for="item in tableColumns" :key="item">
        <TableColumn :column="item">
          <template v-for="slot in Object.keys($slots)" #[slot]="scope">
            <slot :name="slot" v-bind="scope" />
          </template>
        </TableColumn>
      </template>
      <template #empty>
        <slot name="empty">
          <div class="flex table-empty">
            <icon name="empty" size="76" svg />
            <span>暂无数据</span>
          </div>
        </slot>
      </template>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import type { TableInstance } from 'element-plus'
import type { ColumnProps } from './types'
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import useAutoExposed from '@/hooks/useAutoExposed'
import TableColumn from './table-column.vue'

defineOptions({
  inheritAttrs: false,
})
const props = withDefaults(
  defineProps<{
    data?: any[]
    columns?: ColumnProps[]
    showAction?: boolean
  }>(),
  {
    data: () => [],
    columns: () => [],
    showAction: true,
  }
)
const emits = defineEmits<{
  (e: 'add'): void
  (e: 'refresh'): void
  (e: 'print'): void
  (e: 'download'): void
}>()

const attrs = useAttrs()

const instance = getCurrentInstance()

const bindValue = computed(() => ({ border: true, ...attrs }))
const tableColumns = computed<ColumnProps>(() => {
  console.log(
    props.columns.map((item) => ({
      ...item,
      show: item.show ?? true,
      align: item.align || 'center',
    }))
  )
  return props.columns.map((item) => ({
    ...item,
    show: item.show ?? true,
    align: item.align || 'center',
  }))
})
</script>

<style scoped lang="scss">
.table {
  &-box {
    background-color: var(--app-bg-white);
    border-radius: var(--el-border-radius-base) var(--el-border-radius-base) 0 0;
  }
  &-action {
    padding: 10px 16px;
    background-color: var(--el-table-header-bg-color);
  }
  &-empty {
    margin-top: 20px;
    flex-direction: column;
    span {
      color: var(--el-text-color-regular);
    }
  }
}
.right {
  display: flex;
  justify-content: flex-end;
}
</style>
