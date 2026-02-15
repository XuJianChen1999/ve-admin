<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 17:42:29
<<<<<<< HEAD
 * @LastEditTime: 2026-02-02 14:22:55
=======
 * @LastEditTime: 2026-01-27 14:41:48
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
 * @LastEditors: Xujianchen
 * @Description: 侧边栏
-->
<template>
  <el-aside
    v-show="!isMobile"
    :width="`${!config.collapsed ? config.asideWidth : 56}px`"
    :class="[{ 'display-none': config.contentFullScreen }]"
  >
    <div v-if="config.layout !== Layouts.Classic" class="layout-aside__logo">
      <icon svg size="36" name="vite" follow-theme />
      <p v-show="!config.collapsed" class="layout-aside__title">{{ baseName }}</p>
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
import { Layouts, baseName } from '@/constant'
<<<<<<< HEAD
import type { RouteItem } from '@/router/types'
=======
import type { RouteItem } from '@/router/interface'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
.wrapClass {
  &::-webkit-scrollbar {
    display: none !important;
  }
}
.layout-aside {
  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--app-header-height);
    overflow: hidden;
    text-align: center;
    cursor: pointer;
  }
  &__title {
    font-size: 20px;
    color: var(--el-color-primary);
    font-weight: bold;
<<<<<<< HEAD
    margin-left: var(--app-spacing-small);
=======
    margin-left: $app-spacing;
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  }
}
</style>
