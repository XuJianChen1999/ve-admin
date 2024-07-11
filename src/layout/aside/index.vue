<template>
  <el-aside
    v-show="!isMobile"
    :width="`${!globalConfig.isCollapse ? globalConfig.asideWidth : 82}px`"
  >
    <div class="app-logo">
      <transition name="el-zoom-in-top">
        <p v-show="globalConfig.type === 'text'" class="app-title">Vue Admin</p>
      </transition>
      <transition name="el-zoom-in-bottom">
        <icon
          v-show="globalConfig.type === ROUTE_ICON_TYPE.SVG"
          :type="ROUTE_ICON_TYPE.SVG"
          size="50"
          name="logo"
          follow-theme
        />
      </transition>
    </div>
    <el-scrollbar class="scrollbar">
      <el-menu
        :default-active="$route.path"
        :collapse="globalConfig.isCollapse"
        :collapse-transition="false"
        :unique-opened="globalConfig.accordionMode"
        popper-class="custom-popper"
      >
        <aside-menu :menus="menus" />
      </el-menu>
    </el-scrollbar>
  </el-aside>

  <mobile-menu v-show="isMobile" :menus="menus" />
</template>

<script setup>
import { ROUTE_ICON_TYPE } from '@/const/router'
import useConfigStore from '@/store/config'
import Icon from '@/components/icon/index.vue'
import AsideMenu from './components/aside-menu'
import MobileMenu from './components/mobile-menu'

defineProps({ menus: Array })

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)
const isMobile = computed(() => configStore.isMobile)
</script>

<style lang="scss" scoped>
// :deep(.el-menu) {
//   background-color: v-bind(menuBgColor);
// }
// :deep(.el-menu-item.is-active) {
//   color: v-bind(activeColor);
//   background-color: v-bind(menuItemBgColor);
// }
// :deep(.el-menu-item),
// :deep(.el-sub-menu__title) {
//   color: v-bind(fontColor);
//   &:hover {
//     color: v-bind(activeColor);
//     background-color: v-bind(menuItemBgColor);
//   }
// }

.app-title {
  font-size: 32px;
  color: var(--el-color-primary);
  height: var(--el-menu-item-height);
  line-height: var(--el-menu-item-height);
  font-weight: bold;
  text-shadow: 0 8px 10px var(--el-color-primary);
  // animation: flicker 2s infinite;
}
.app-logo {
  padding-top: $space-small-s;
  height: 50px;
  overflow: hidden;

  text-align: center;
  img {
    width: 150px;
    height: 60px;
    cursor: pointer;
  }
}
.scrollbar {
  margin-bottom: $space-small;
}

// @keyframes flicker {
//   0% {
//     opacity: 1;
//   }
//   50% {
//     opacity: 0.5;
//   }
//   100% {
//     opacity: 1;
//   }
// }
</style>
