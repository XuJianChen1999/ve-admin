<template>
  <el-aside
    v-show="!isMobile"
    :width="`${!globalConfig.isCollapse ? globalConfig.asideWidth : 82}px`"
    :class="{ displayNone: globalConfig.contentFullScreen }"
  >
    <div v-if="showLogo" class="app-logo">
      <transition name="el-zoom-in-top">
        <p v-show="globalConfig.type === 'text'" class="app-title">Vue Admin</p>
      </transition>
      <transition name="el-zoom-in-bottom">
        <icon
          v-show="globalConfig.type === ICON_TYPE.SVG"
          :type="ICON_TYPE.SVG"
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
import { ICON_TYPE } from '@/const'
import useConfigStore from '@/store/modules/config'
import AsideMenu from '../menu/aside-menu'
import MobileMenu from '../menu/mobile-menu'

defineProps({
  menus: Array,
  showLogo: {
    type: Boolean,
    default: true,
  },
})

const configStore = useConfigStore()

const isMobile = computed(() => configStore.isMobile)

const globalConfig = computed(() => inject('globalConfig').value)
</script>

<style lang="scss" scoped>
/* el-menu */
:deep(.el-menu) {
  display: flex;
  flex-direction: column;
  gap: $menu-margin;
  border-right: none;
  margin: 0 $menu-margin;
  background-color: var(--el-bg-color) !important;
}

:deep(.el-sub-menu .el-menu) {
  margin: 0 !important;
}

:deep(.el-menu-item.is-active) {
  color: var(--el-menu-active-color);
  background-color: var(--el-color-primary-light-9);
}

:deep(.el-menu--collapse > .el-menu-item.is-active) {
  background-color: var(--el-color-primary) !important;
  color: var(--el-color-white) !important;
}

:deep(.el-sub-menu .el-menu-item:first-child) {
  margin-top: $menu-margin;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  color: var(--el-text-color-primary);
  height: $menu-height;
  line-height: $menu-height;
  border-radius: $menu-radius;

  &:hover {
    color: var(--el-color-primary);

    .el-text {
      color: var(--el-color-primary);
    }
  }
}

:deep(.el-menu--collapse .el-menu-item:hover) {
  svg,
  .el-icon {
    color: var(--el-color-primary);
  }
}

:deep(.el-menu--collapse .el-sub-menu.is-active .el-sub-menu__title) {
  color: var(--el-color-white);
  background-color: var(--el-color-primary);

  &:hover {
    color: var(--el-color-white);
  }
}

:deep(.el-menu--collapse > .el-sub-menu > .el-sub-menu__title) {
  justify-content: center;

  &:hover {
    color: var(--el-color-primary);
  }
}

:deep(.el-sub-menu .el-menu--inline .el-menu-item) {
  padding-left: calc(
    var(--el-menu-base-level-padding) + var(--el-menu-level) *
      var(--el-menu-level-padding)
  );
}

// FIXME: el-menu--collapse subtitle not display
:deep(.el-menu--collapse > .el-sub-menu > .el-sub-menu__title > span) {
  visibility: inherit;
  width: auto;
  height: auto;
}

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
