<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: xujianchen
 * @LastEditTime: 2025-01-03 09:44:19
 * @Description: layout默认布局
-->
<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <el-main class="main-box">
        <router-view v-slot="{ Component, route }">
          <transition
            :name="globalConfig.transitionName"
            mode="out-in"
          >
            <keep-alive :include="keepAliveList">
              <component
                :is="createComponentWrapper(Component, route)"
                v-if="isShowRoute"
                :key="route.fullPath"
              />
            </keep-alive>
          </transition>
        </router-view>
        <iframe-view />
      </el-main>
      <footer
        v-show="globalConfig.isShowFooter"
        class="footer"
      >
        xxx版权所有
      </footer>
    </el-container>
  </el-container>
</template>

<script setup>
import AsideBar from '../components/aside'
import HeaderBar from '../components/header'
import IframeView from '../components/iframe'

defineProps({
  menuList: {
    type: Array,
    default: () => [],
  },
  keepAliveList: {
    type: Array,
    default: () => [],
  },
  globalConfig: {
    type: Object,
    default: () => ({}),
  },
  isShowRoute: Boolean,
})

const wrapperMap = new Map()

// FIXME: 详情页keep-alive问题
function createComponentWrapper(component, route) {
  if (!component) return
  const wrapperName = route.fullPath
  let wrapper = wrapperMap.get(wrapperName)
  if (!wrapper) {
    wrapper = { name: wrapperName, render: () => h(component) }
    wrapperMap.set(wrapperName, wrapper)
  }
  return h(wrapper)
}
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
