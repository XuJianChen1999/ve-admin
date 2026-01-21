<!--
 * @Author: Xujianchen
 * @Date: 2026-01-21 16:03:10
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-01-21 21:53:29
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
const config = computed(() => configStore.config)
const isMobile = computed(() => configStore.isMobile)
</script>

<style scoped lang="scss">
.layout-default {
  &__aside {
    position: relative;
    background-color: var(--el-bg-color);
    box-shadow: 0 0 12px 0 var(--el-color-primary-light-9);
    padding: $app-menu-space calc($app-menu-space * 2);
    transition: all .3s;
    &.no-padding {
      padding: 0;
    }
  }
  :deep(.el-scrollbar) {
    height: calc(100% - $app-header-height) !important;
  }
}

html.dark {
  .layout-default__aside {
    background-color: var(--el-bg-color-overlay);
  }
}
</style>
