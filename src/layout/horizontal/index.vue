<!--
 * @Author: Xujianchen
 * @Date: 2025-01-06 14:42:14
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-06 16:58:10
 * @Description: 横向通栏布局
-->
<template>
  <el-container class="layout-horizontal">
    <el-header class="layout-horizontal-header flex">
      <img
        class="layout-horizontal-logo"
        src="@/assets/images/logo.png"
        alt="logo"
      />
      <el-menu
        v-if="!isMobile"
        mode="horizontal"
        :router="false"
        :default-active="$route.path"
      >
        <template v-for="subItem in menuList" :key="subItem.path">
          <el-sub-menu
            v-if="subItem.children?.length"
            :key="subItem.path"
            :index="subItem.path + 'el-sub-menu'"
          >
            <template #title>
              <icon
                :name="subItem.meta.icon || 'ElementPlus'"
                :type="subItem.meta?.iconType"
              />
              <span>{{ subItem.meta.title }}</span>
            </template>
            <aside-menu :menus="subItem.children" />
          </el-sub-menu>
          <el-menu-item
            v-else
            :key="subItem.path + 'el-menu-item'"
            :index="subItem.path"
            @click="handleClickMenu(subItem)"
          >
            <icon
              :name="subItem.meta.icon || 'ElementPlus'"
              :type="subItem.meta?.iconType"
            />

            <template #title>
              <span>{{ subItem.meta.title }}</span>
            </template>
          </el-menu-item>
        </template>
      </el-menu>
      <div class="flex">
        <tool-bar />
      </div>
    </el-header>
    <el-main class="main-box">
      <router-view v-slot="{ Component, route }">
        <transition :name="globalConfig.transitionName" mode="out-in">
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

    <mobile-menu v-if="isMobile" :menus="menuList" />
  </el-container>
</template>

<script setup>
import { ROUTE_TYPE } from '@/const/router'
import useKeepAliveStore from '@/store/modules/keep-alive'
import useConfigStore from '@/store/modules/config'
import AsideMenu from '@/layout/components/menu/aside-menu'
import IframeView from '@/layout/components/iframe'
import ToolBar from '@/layout/components/tool-bar'
import MobileMenu from '@/layout/components/menu/mobile-menu'

const router = useRouter()
const keepAliveStore = useKeepAliveStore()
const configStore = useConfigStore()

const menuList = computed(() => inject('menuList').value)
const globalConfig = computed(() => inject('globalConfig').value)
const isShowRoute = computed(() => inject('isShowRoute').value)
const isMobile = computed(() => configStore.isMobile)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)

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

function handleClickMenu(item) {
  if (item.meta.type === ROUTE_TYPE.LINK) {
    return window.open(item.path, '_blank')
  }
  router.push(item.path)
}
</script>

<style scoped lang="scss">
@import './index.scss';

:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
  padding: 0 !important;
}
</style>
