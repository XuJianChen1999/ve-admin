<!--
 * @Author: Xujianchen
 * @Date: 2025-01-06 17:11:48
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-08 16:08:34
 * @Description: layout经典布局
-->
<template>
  <el-container style="display: flex; flex-direction: column">
    <div class="layout-classic-header flex">
      <div class="layout-classic-logo">
        <img src="@/assets/images/logo.png" alt="logo" />
      </div>
      <header-bar />
    </div>
    <el-container class="layout-classic-container">
      <aside-bar :menus="menuList" :show-logo="false" />
      <el-container style="display: flex; flex-direction: column">
        <tabs-view />
        <content />
        <footer-bar />
      </el-container>
    </el-container>
  </el-container>
</template>

<script setup>
import useAuthStore from '@/store/modules/auth'
import HeaderBar from '@/layout/components/header'
import AsideBar from '@/layout/components/aside'
import Content from '@/layout/components/content'
import TabsView from '@/layout/components/tabs-view'
import FooterBar from '@/layout/components/footer'

const menuList = computed(() => useAuthStore().menuList)
</script>

<style scoped lang="scss">
:deep(.el-aside) {
  transition: width 0.3s;
  background-color: var(--el-bg-color) !important;
  border-right: 1px solid var(--el-border-color);
  box-shadow: none !important;
  padding-top: $app-menu-margin;
}
:deep(.el-header) {
  height: $app-header-height !important;
}
:deep(.el-scrollbar) {
  height: inherit !important;
}
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
  padding: 0 !important;
}
:deep(.scrollbar) {
  margin-bottom: 0 !important;
}

.layout-classic {
  &-header {
    width: 100%;
    height: $app-header-height !important;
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
  &-container {
    // FIXME: 61px = $app-header-height + header-border-bottom
    height: calc(100vh - 61px - $app-menu-margin);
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
</style>
