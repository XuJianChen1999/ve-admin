<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 17:42:29
 * @LastEditTime: 2026-01-21 16:04:17
 * @LastEditors: Xujianchen
 * @Description: 侧边栏
-->
<template>
  <el-aside
    v-show="!isMobile"
    :width="`${!config.collapsed ? config.asideWidth : 68}px`"
    :class="['layout-aside__wrapper', { 'display-none': config.contentFullScreen }]"
  >
    <div v-if="config.layout !== Layouts.Classic" class="layout-aside__logo">
      <icon svg size="36" name="vite" follow-theme />
      <p v-show="!config.collapsed" class="layout-aside__title">Vue Admin</p>
    </div>
    <el-scrollbar>
      <el-menu
        :router="false"
        :default-active="$route.path"
        :collapse="config.collapsed"
        :collapse-transition="false"
        :unique-opened="config.accordionMode"
        :popper-effect="popperEffect"
        :popper-style="{
          borderRadius: 'var(--el-border-radius-base)',
        }"
      >
        <aside-menu :menus="menus" />
      </el-menu>
    </el-scrollbar>
  </el-aside>
  <mobile-menu :menus="menus" />
</template>

<script setup lang="ts">
import { Layouts } from '@/constant'
import type { RouteItem } from '@/router/interface'
import useConfigStore from '@/stores/modules/config'
import AsideMenu from '@/layouts/components/menu/aside-menu.vue'
import MobileMenu from '@/layouts/components/menu/mobile-menu.vue'

defineProps<{
  menus: RouteItem[]
}>()

const configStore = useConfigStore()

const isMobile = computed(() => configStore.isMobile)
const config = computed(() => configStore.config)
const popperEffect = computed(() => configStore.popperEffect)
</script>

<style scoped lang="scss">
.layout-aside {
  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    height: $app-header-height;
    overflow: hidden;
    text-align: center;
    cursor: pointer;
    .el-icon {
      margin-right: calc($app-menu-space * 2);
    }
  }
  &__title {
    font-size: 20px;
    color: var(--el-color-primary);
    font-weight: bold;
    margin-left: $app-menu-space;
  }
}
</style>
