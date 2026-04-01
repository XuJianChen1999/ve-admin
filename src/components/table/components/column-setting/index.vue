<template>
  <Modal title="表格列设置">
    <el-table
      :data="columnSetting"
      :border="true"
      row-key="prop"
      default-expand-all
      :tree-props="{ children: '_children' }"
    >
      <el-table-column prop="label" align="center" label="列名" />
      <el-table-column v-slot="scope" prop="isShow" align="center" label="显示">
        <el-switch v-model="scope.row.isShow"></el-switch>
      </el-table-column>
      <el-table-column v-slot="scope" prop="sortable" align="center" label="排序">
        <el-switch v-model="scope.row.sortable"></el-switch>
      </el-table-column>
      <template #empty>
        <div class="table-empty">
          <icon name="empty" size="66" svg />
          <div>暂无可配置列</div>
        </div>
      </template>
    </el-table>
  </Modal>
</template>

<script setup lang="ts">
import type { ColumnSettingProps, ColumnSettingExpose } from './types'
import { useModal } from '@/hooks/useModal'

defineProps<ColumnSettingProps>()

const { Modal, open, close } = useModal('drawer')

defineExpose<ColumnSettingExpose>({
  open,
  close,
})
</script>
