<!--
 * @Author: Xujianchen
 * @Date: 2026-01-21 16:03:10
 * @LastEditors: Xujianchen
<<<<<<< HEAD
 * @LastEditTime: 2026-02-02 14:23:45
=======
 * @LastEditTime: 2026-01-26 10:03:45
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
 * @Description: 默认布局
-->
<template>
  <el-container class="layout layout-default">
    <div :class="['layout-default__aside', 'layout-aside', { 'no-padding': isMobile }]">
      <layout-aside :menus="menuList" />
    </div>
    <el-container style="display: flex; flex-direction: column">
      <layout-header />
      <layout-content />
      <layout-footer />
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import useAuthStore from '@/stores/modules/auth'
import useConfigStore from '@/stores/modules/config'
import LayoutAside from '@/layouts/components/aside/index.vue'
import LayoutHeader from '@/layouts/components/header/index.vue'
import LayoutContent from '@/layouts/components/content/index.vue'
import LayoutFooter from '@/layouts/components/footer/index.vue'

const authStore = useAuthStore()
const configStore = useConfigStore()

const menuList = computed(() => authStore.menuList)
const isMobile = computed(() => configStore.isMobile)
</script>

<style scoped lang="scss">
.layout-default {
  &__aside {
    position: relative;
    background-color: var(--el-bg-color);
<<<<<<< HEAD
    box-shadow: 1px 0 3px rgba(0, 21, 41, 0.08);
=======
    box-shadow: 0 0 12px 0 var(--el-color-primary-light-9);
    padding: $app-spacing calc($app-spacing * 2);
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    transition: all 0.3s;
    &.no-padding {
      padding: 0;
    }
    :deep(.el-scrollbar) {
      height: calc(100% - var(--app-header-height)) !important;
    }
    :deep(.el-scrollbar__thumb) {
      display: none;
    }
  }
}

html.dark {
  .layout-default__aside {
    background-color: #1f1f1f;
    box-shadow: 0 1px 2px rgba(255, 255, 255, 0.6);
  }
}
</style>
