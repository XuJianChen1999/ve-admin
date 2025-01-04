<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: xujianchen
 * @LastEditTime: 2025-01-04 16:27:01
 * @Description: layout分栏布局
-->
<template>
  <el-container>
    <!-- 第一级菜单 -->
    <div
      v-if="!isMobile"
      class="layout-columns-aside"
    >
      <div class="layout-columns-logo-box">
        <router-link :to="REDIRECT_PATH">
          <img
            class="layout-columns-logo"
            src="@/assets/images/logo.png"
          >
        </router-link>
      </div>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <ul>
            <li
              v-for="item in menuList"
              :key="item"
              :class="parentActiveMenu.path === item.path ? 'active' : ''"
              @click="initMenu(item)"
            >
              <icon
                v-show="item.meta.icon"
                :name="item.meta.icon"
                :type="item.meta.iconType"
              />
              <menu-title
                :tippyProps="{
                  offset: [0, -5],
                  theme: globalConfig.theme,
                }"
                :text-type="''"
              >
                {{ item.meta.title }}
              </menu-title>
            </li>
          </ul>
        </el-scrollbar>
      </div>
    </div>
    <!-- 二级/子级 -->
    <div
      v-if="!isMobile && childrenMenus.length > 0"
      :style="{
        width: globalConfig.isCollapse ? '60px' : globalConfig.asideWidth + 'px'
      }"
      :class="['layout-columns-children-aside', { isCollapse: globalConfig.isCollapse }]"
    >
      <div
        v-if="!globalConfig.isCollapse"
        class="layout-columns-children-aside-top"
      >
        <h2>{{ parentActiveMenu?.meta?.title }}</h2>
      </div>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <el-menu
            router
            :default-active="childrenActivePath"
            :collapse="globalConfig.isCollapse"
            :unique-opened="globalConfig.accordionMode"
            :collapse-transition="false"
            @select="(path) => (childrenActivePath = path)"
          >
            <aside-menu :menus="childrenMenus" />
          </el-menu>
        </el-scrollbar>
      </div>
    </div>
    <!-- 主体 -->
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
    </el-container>
  </el-container>
</template>

<script setup>
import { REDIRECT_PATH } from '@/const/router'
import { filterUrl } from '@/router/helper/utils'
import AsideMenu from '@/layout/components/aside/components/aside-menu'
import MenuTitle from '@/layout/components/menu-title'
import HeaderBar from '@/layout/components/header'
import IframeView from '@/layout/components/iframe'

defineProps({
  menuList: {
    type: Array,
    default: () => [],
  },
  globalConfig: {
    type: Object,
    default: () => ({}),
  },
  keepAliveList: {
    type: Array,
    default: () => [],
  },
  isShowRoute: Boolean,
})

const route = useRoute()

const parentActiveMenu = ref({})
const childrenMenus = ref([])
const childrenActivePath = ref('')
const wrapperMap = new Map()

const isMobile = computed(() => inject('isMobile').value)

watch(
  () => route,
  (newVal) => {
    const first = newVal.meta.breadcrumb ? newVal.meta.breadcrumb[0] : {}
    parentActiveMenu.value = first
    childrenMenus.value = filterUrl(first?.children)
    childrenActivePath.value = newVal.path
  },
  {
    immediate: true,
    deep: true,
  },
)

function initMenu(item) {
  parentActiveMenu.value = item
  childrenMenus.value = filterUrl(item.children)
}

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

<style scoped lang="scss">
@import './fix.scss';
@import './index.scss';
</style>
