<!--
 * @Author: Xujianchen
 * @Date: 2025-01-06 17:11:48
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-07 10:47:04
 * @Description: layout经典布局
-->
<template>
  <el-container
    style="display: flex; flex-direction: column; overflow-y: hidden"
  >
    <div class="layout-classic-header flex">
      <div class="layout-classic-logo">
        <img src="@/assets/images/logo.png" alt="logo" />
      </div>
      <header-bar />
    </div>
    <el-container>
      <aside-bar :menus="menuList" :show-logo="false" />
      <el-container style="display: flex; flex-direction: column">
        <tabs-view />
        <content class="main-content" />
      </el-container>
    </el-container>
  </el-container>
</template>

<script setup>
import { filterUrl } from '@/router/helper/utils'
import useAuthStore from '@/store/modules/auth'
import HeaderBar from '../components/header'
import AsideBar from '../components/aside'
import Content from '../components/content'
import TabsView from '../components/tabs-view'

const menuList = computed(() => filterUrl(useAuthStore().menuList))
</script>

<style scoped lang="scss">
:deep(.el-aside) {
  transition: width 0.3s;
  background-color: var(--el-bg-color) !important;
  border-right: 1px solid var(--el-border-color);
  box-shadow: none !important;
}
:deep(.el-container) {
  height: 100%;
}
:deep(.el-scrollbar) {
  height: inherit !important;
}
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
  padding: 0 !important;
}

.layout-classic {
  &-header {
    width: 100%;
    height: 60px !important;
    background-color: var(--el-bg-color-overlay);
    border-bottom: 1px solid var(--el-border-color);
  }
  &-logo {
    height: 33px;
    padding-left: $space-medium-s;
    img {
      width: 100%;
      height: 100%;
      transform: scale(0.7);
    }
  }
}

.app-header {
  width: calc(100% - 50px);
  .top {
    border-bottom: none;
  }
}
.tabs-view {
  background-color: var(--el-bg-color) !important;
}
.scrollbar {
  margin-bottom: 0;
}
</style>
