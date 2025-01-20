<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-18 16:11:56
 * @Description: layout默认布局
-->
<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <content />
      <footer-bar />
    </el-container>
  </el-container>
</template>

<script setup>
import useAuthStore from '@/store/modules/auth'
import AsideBar from '@/layout/components/aside'
import HeaderBar from '@/layout/components/header'
import Content from '@/layout/components/content'
import FooterBar from '@/layout/components/footer'

const menuList = computed(() => useAuthStore().fltMenus)
</script>

<style lang="scss" scoped>
/* aside */
:deep(.el-aside) {
  position: relative;
  height: 100%;
  transition: width 0.5s;
  -webkit-transition: width 0.5s;
  -moz-transition: width 0.5s;
  // FIXME: 欧朋浏览器下需兼容
  -o-transition: width 0.5s;
  -ms-transition: width 0.5s;
  background-color: var(--el-bg-color) !important;
  box-shadow: 0 0 18px 0 var(--el-color-primary-light-9);
  z-index: inherit;
}

/* scrollbar */
:deep(.el-aside > .el-scrollbar) {
  height: calc(100% - 90px);
  padding-top: $space-small-s;
}

:deep(.el-dropdown) {
  font-size: $font-size-medium-x;
}

:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
  padding: 0 !important;
}

.footer {
  height: 30px;
  line-height: 30px;
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
}
</style>
