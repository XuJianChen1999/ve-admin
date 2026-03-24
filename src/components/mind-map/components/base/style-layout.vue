<!--
 * @Author: Xujianchen
 * @Date: 2026-03-10 08:41:39
 * @LastEditTime: 2026-03-24 10:42:11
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
import { provide } from 'vue'

const props = defineProps<{
  title: string
  size?: number
  labelWidth?: string
}>()

provide('size', props.size)
provide('labelWidth', props.labelWidth)
</script>

<style scoped lang="scss">
.style-layout {
  width: 100%;
  margin-top: 40px;
}
</style>
