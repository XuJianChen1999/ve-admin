<!--
 * @Author: Xujianchen
 * @Date: 2026-01-15 15:10:34
 * @LastEditTime: 2026-02-27 17:37:38
 * @LastEditors: Xujianchen
 * @Description: 经典布局
-->
<template>
  <el-container class="layout-classic" style="display: flex; flex-direction: column">
    <div :class="['layout-classic__header flex', { 'display-none': config.contentFullScreen }]">
      <div class="layout-classic__logo flex">
        <div class="flex">
          <div v-if="!isMobile" class="flex">
            <icon name="vite" size="36" follow-theme svg />
            <span>{{ baseName }}</span>
          </div>
          <div class="icon-box" @click="configStore.setConfig('collapsed', !config.collapsed)">
            <icon :name="!config.collapsed ? 'Fold' : 'Expand'" />
          </div>
        </div>
        <breadcrumb />
      </div>

      <layout-header />
    </div>
    <el-container class="layout-classic__container">
      <div
        :class="[
          'layout-classic__aside',
          'layout-aside',
          { 'no-padding': isMobile || config.contentFullScreen },
        ]"
      >
        <layout-aside :menus="menuList" />
      </div>
      <el-container style="display: flex; flex-direction: column">
        <tabs-view />
        <layout-content />
        <layout-footer />
      </el-container>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { baseName } from '@/constant'
import { useAuthStore } from '@/stores/modules/auth'
import { useConfigStore } from '@/stores/modules/config'
import LayoutAside from '@/layouts/components/aside/index.vue'
import LayoutHeader from '@/layouts/components/header/index.vue'
import LayoutContent from '@/layouts/components/content/index.vue'
import LayoutFooter from '@/layouts/components/footer/index.vue'
import TabsView from '@/layouts/components/tabs-view/index.vue'
import Breadcrumb from '@/layouts/components/header/components/breadcrumb.vue'

const authStore = useAuthStore()
const configStore = useConfigStore()

const menuList = computed(() => authStore.menuList)
const isMobile = computed(() => configStore.isMobile)
const config = computed(() => configStore.config)
</script>

<style scoped lang="scss">
.layout-classic {
  &__header {
    width: calc(100% - 20px);
    padding-left: 20px;
    height: var(--app-header-height) !important;
    background-color: var(--el-bg-color);
    justify-content: space-between;
    :deep(.layout-header) {
      box-shadow: none;
    }
  }
  &__logo {
    cursor: pointer;
    span {
      margin: 0 12px;
      font-size: 24px;
      font-weight: bold;
      color: var(--el-color-primary);
    }
  }
  &__aside {
    border-top: 1px solid var(--el-border-color);
    border-right: 1px solid var(--el-border-color);
    background-color: var(--el-bg-color);
    padding-top: var(--app-spacing-small);
    height: calc(100vh - var(--app-header-height) - var(--app-spacing-small) - 1px);
    &.no-padding {
      padding: 0;
    }
  }
  &-container {
    height: calc(100vh - var(--app-header-height));
  }
}

.tabs-view {
  background-color: var(--el-bg-color);
}

html.dark {
  .layout-classic__header,
  .layout-classic__aside,
  .tabs-view {
    background-color: var(--el-bg-color-overlay);
  }
}
</style>
