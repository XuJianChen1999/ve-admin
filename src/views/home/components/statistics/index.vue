<!--
 * @Author: Xujianchen
 * @Date: 2026-04-03 20:02:51
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-04 10:15:11
 * @Description: 
-->
<template>
  <el-row :gutter="20">
    <el-col
      v-for="(component, path) in cards"
      :key="path"
      :lg="6"
      :md="12"
      :sm="24"
      style="margin-bottom: 20px"
    >
      <component :is="component" />
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
const modules = import.meta.glob('./*-card.vue', {
  eager: true,
  import: 'default',
})
const cards = Object.fromEntries(
  Object.entries(modules)
    .map(([path, component]) => [path, markRaw(component as Component)])
    .reverse()
)
</script>

<style lang="scss">
.statistics {
  &-header {
    svg {
      color: var(--el-text-color-placeholder) !important;
    }
    .title {
      flex: 1;
      font-size: 14px;
      color: var(--el-text-color-placeholder);
    }
  }
  &-total {
    font-size: 26px;
    margin-top: calc(var(--app-spacing-small) * 3);
    font-weight: 600;
    
  }
  &-trend {
    display: flex;
    font-size: 14px;
    margin-top: 20px;
    color: var(--el-text-color-primary);
  }
  &-bottom {
    color: var(--el-text-color-primary);
    font-size: 14px;
  }
}
</style>

<style scoped lang="scss">
:deep(.el-divider--horizontal) {
  margin: 12px 0 !important;
}
:deep(.el-col) {
  margin-bottom: 0 !important;
}
</style>
