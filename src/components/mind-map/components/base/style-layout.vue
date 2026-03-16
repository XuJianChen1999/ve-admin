<!--
 * @Author: Xujianchen
 * @Date: 2026-03-10 08:41:39
 * @LastEditTime: 2026-03-10 10:33:41
 * @LastEditors: Xujianchen
 * @Description: 样式项包裹容器组件
-->
<template>
  <div class="style-layout">
    <div class="style-layout__title">{{ title }}</div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<style scoped lang="scss">
.style-layout {
  width: 100%;
  margin-top: 40px;
}
</style>
