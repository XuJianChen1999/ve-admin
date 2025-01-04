<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: xujianchen
 * @LastEditTime: 2025-01-04 16:35:07
 * @Description: layout默认布局
-->
<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <content />
  </el-container>
</template>

<script setup>
import AsideBar from '../components/aside'
import Content from '../components/content'

defineProps({
  menuList: {
    type: Array,
    default: () => [],
  },
})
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

.footer {
  height: 30px;
  line-height: 30px;
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
}
</style>
