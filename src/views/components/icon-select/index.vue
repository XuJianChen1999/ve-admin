<template>
  <el-card shadow="never" header="图标选择">
    <el-space direction="vertical" alignment="start" :size="20">
      <el-radio-group v-model="mode">
        <el-radio-button label="弹窗模式" value="modal" />
        <el-radio-button label="选择器模式" value="select" />
      </el-radio-group>
      <icon-select v-model="icon" :mode="mode" @select="select" />
    </el-space>
  </el-card>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { IconSelectItem } from '@/components/icon-select/index.vue'
import IconSelect from '@/components/icon-select/index.vue'

const icon = ref<string>('')
const mode = ref<'select' | 'modal'>('select')

function select(item: IconSelectItem) {
  ElMessage.success(`选中图标：${item.name}，类型是：${item.iconType}`)
}
</script>
