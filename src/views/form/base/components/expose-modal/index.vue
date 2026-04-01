<!--
 * @Author: Xujianchen
 * @Date: 2026-02-28 16:39:15
 * @LastEditTime: 2026-02-28 17:44:05
 * @LastEditors: Xujianchen
 * @Description: 暴露出去的实例文档说明
-->
<template>
  <Modal title="暴露实例">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="(validate, ...) as FormInstance"
        >el-form所有暴露出去的实例</el-descriptions-item
      >
      <el-descriptions-item label="componentRefs"
        >所有表单组件的暴露的实例，key为配置表单的component</el-descriptions-item
      >
      <el-descriptions-item label="getConfigItem">根据prop获取表单配置项</el-descriptions-item>
    </el-descriptions>
  </Modal>
</template>

<script setup lang="ts">
import { useModal } from '@/hooks/useModal'

const { Modal, open, close } = useModal()

defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label) {
  color: #c41d7f;
}
</style>
