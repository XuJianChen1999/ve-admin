<template>
  <footer
    v-show="config.footerVisible"
    :class="['layout-footer', { 'display-none': config.contentFullScreen }]"
  >
    <span>Copyright © 2023 - {{ year }}</span>
    <span
      >Powered by
      <a href="https://gitee.com/xujianchen/vue-admin" target="_blank"
        >vue3-element-plus-admin</a
      ></span
    >
  </footer>
</template>

<script setup lang="ts">
import useConfigStore from '@/stores/modules/config'

const configStore = useConfigStore()

const config = computed(() => configStore.config)

const year = new Date().getFullYear()
</script>

<style scoped lang="scss">
.layout-footer {
  height: 32px;
  line-height: 32px;
  background-color: var(--el-bg-color);
  padding-left: 20px;
  border-top: 1px solid var(--el-border-color);
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
  cursor: pointer;
}
</style>
