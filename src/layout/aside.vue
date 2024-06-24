<template>
  <el-aside
    v-show="!isMobile"
    :width="`${!globalConfig.isCollapse ? globalConfig.asideWidth : 82}px`"
  >
    <div v-show="!globalConfig.isCollapse" class="aside-logo flex">
      <transition name="el-zoom-in-top" mode="out-in">
        <p v-show="globalConfig.type === 'text'" class="app-title">物业管理系统</p>
      </transition>
      <transition name="el-zoom-in-bottom" mode="out-in">
        <icon type="svg" name="logo" isFollowTheme size="50" />
      </transition>
      <!-- <icon type="svg" name="logo" isFollowTheme size="50" /> -->
    </div>
    <el-scrollbar>
      <el-menu
        router
        :default-active="$route.path"
        :collapse="globalConfig.isCollapse"
        :collapse-transition="false"
        unique-opened
      >
        <aside-menu :menus="menus" />
      </el-menu>
    </el-scrollbar>
  </el-aside>

  <mobile-menu v-show="isMobile" :menus="menus" />
</template>

<script setup>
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
.app-title {
  font-size: $font-size-large-x;
  color: #333;
  height: var(--el-menu-item-height);
  line-height: var(--el-menu-item-height);
  font-weight: bold;
}
.aside-logo {
  // padding-left: var(--el-menu-base-level-padding);
  padding-top: $space-small-s;
  transition: all 0.5s;
  height: 50px;
  overflow: hidden;
  margin-bottom: $space-small;
  justify-content: center;
  img {
    width: 150px;
    height: 60px;
    cursor: pointer;
  }
}
</style>
