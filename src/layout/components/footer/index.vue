<template>
  <footer v-show="isShowFooter" class="footer">
    <span>Copyright © 2023 - {{ year }}</span>
    <span
      >Powered by
      <a href="https://gitee.com/xujianchen/vue-admin" target="_blank"
        >vue3-element-plus-admin</a
      ></span
    >
  </footer>
</template>

<script setup>
import useConfigStore from '@/store/modules/config'

const isShowFooter = computed(() => useConfigStore().globalConfig.isShowFooter)
console.log(isShowFooter.value)

const year = new Date().getFullYear()
</script>

<style scoped lang="scss">
.footer {
  height: 32px;
  line-height: 32px;
  background-color: var(--el-bg-color);
  padding-left: $space-medium-s;
  border-top: 1px solid var(--el-border-color);
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
  cursor: pointer;
}
</style>
