<template>
  <div class="mind-map-box">
    <mind-map />
  </div>
</template>

<script setup lang="ts">
const MindMap = defineAsyncComponent(() => import('@/components/mind-map/index.vue'))
</script>

<style scoped lang="scss">
.mind-map-box {
  height: 100%;
  overflow-y: hidden;
}
</style>
