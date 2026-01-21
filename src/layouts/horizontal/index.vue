<!--
 * @Author: Xujianchen
 * @Date: 2026-01-15 15:36:52
 * @LastEditTime: 2026-01-21 18:26:16
 * @LastEditors: Xujianchen
 * @Description: 横向布局
-->
<template>
  <el-container class="layout-horizontal">
    <el-header class="layout-horizontal__header flex">
      <icon class="layout-horizontal__logo" name="vite" size="36" svg />
      <div
        class="layout-horizontal__menu"
        height="40"
        wrap-class="layout-horizontal__scrollbar-wrap"
        view-class="layout-horizontal__scrollbar-view"
      >
        <el-menu
          v-if="!isMobile"
          mode="horizontal"
          :router="false"
          :default-active="$route.path"
          :unique-opened="config.accordionMode"
        >
          <template v-for="subItem in menuList" :key="subItem.path">
            <el-sub-menu
              v-if="subItem.children?.length"
              :key="subItem.path"
              :index="subItem.path + 'el-sub-menu'"
            >
              <template #title>
                <icon :name="subItem?.meta?.icon" :type="subItem.meta?.iconType" />
                <span>{{ subItem?.meta?.title }}</span>
                <div class="sub-menu__icon-arrow">
                  <icon name="down" size="14" svg />
                </div>
              </template>
              <aside-menu :menus="subItem.children" />
            </el-sub-menu>
            <el-menu-item
              v-else
              :key="subItem.path + 'el-menu-item'"
              :index="subItem.path"
              @click="handleClickMenu(subItem)"
            >
              <icon :name="subItem?.meta?.icon" :type="subItem.meta?.iconType" />
              <template #title>
                <span>{{ subItem?.meta?.title }}</span>
              </template>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
      <div class="flex">
        <toolbar />
      </div>
    </el-header>
    <layout-content />
    <layout-footer />

    <mobile-menu :menus="menuList" />
  </el-container>
</template>

<script setup lang="ts">
import { ExternalRouteType } from '@/router/types'
import type { RouteItem } from '@/router/interface'
import useAuthStore from '@/stores/modules/auth'
import useConfigStore from '@/stores/modules/config'
import LayoutContent from '@/layouts/components/content/index.vue'
import LayoutFooter from '@/layouts/components/footer/index.vue'
import AsideMenu from '@/layouts/components/menu/aside-menu.vue'
import MobileMenu from '@/layouts/components/menu/mobile-menu.vue'
import Toolbar from '@/layouts/components/toolbar/index.vue'

const router = useRouter()
const authStore = useAuthStore()
const configStore = useConfigStore()

const menuList = computed(() => authStore.menuList)
const isMobile = computed(() => configStore.isMobile)
const config = computed(() => configStore.config)

const handleClickMenu = (item: RouteItem) => {
  if ((item as RouteItem).meta?.type === ExternalRouteType.Link) {
    return window.open(item.path, '_blank')
  }
  router.push(item.path as string)
}
</script>

<style lang="scss">
.layout-horizontal__scrollbar-view,
.layout-horizontal__scrollbar-wrap {
  height: $app-menu-height !important;
}
</style>
<style scoped lang="scss">
.layout-horizontal {
  width: 100%;
  height: 100%;
  &__header {
    justify-content: space-between;
    height: $app-header-height !important;
    background-color: var(--el-bg-color);
    border-bottom: 1px solid var(--el-border-color);
    padding: calc($app-menu-space * 2) 20px !important;
  }
  &__logo {
    margin-right: 10px;
  }
  &__menu {
    flex: 1;
    height: 100%;
    overflow-y: hidden;
    overflow-x: scroll;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .el-menu {
    // overflow: hidden;
    height: 100%;

    border-bottom: none;
  }
}
</style>
