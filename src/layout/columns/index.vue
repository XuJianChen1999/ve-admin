<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-08 15:54:40
 * @Description: layout分栏布局
-->
<template>
  <el-container>
    <!-- 第一级菜单 -->
    <div v-if="!isMobile" class="layout-columns-aside">
      <div class="layout-columns-logo-box">
        <router-link :to="REDIRECT_HOME_PATH">
          <img class="layout-columns-logo" src="@/assets/images/logo.png" />
        </router-link>
      </div>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <ul>
            <li
              v-for="item in menuList"
              :key="item"
              :class="[
                { active: parentActiveMenu.path === item.path },
                'layout-columns-li',
              ]"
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
        width: globalConfig.isCollapse
          ? '70px'
          : globalConfig.asideWidth + 'px',
      }"
      :class="[
        'layout-columns-children-aside',
        { isCollapse: globalConfig.isCollapse },
      ]"
    >
      <div
        v-if="!globalConfig.isCollapse"
        class="layout-columns-children-aside-top"
      >
        <div class="layout-columns-title">
          {{ parentActiveMenu?.meta?.title }}
        </div>
      </div>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <el-menu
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
    <!-- 移动端菜单 -->
    <mobile-menu v-if="isMobile" :menus="menuList" />
    <!-- 主体 -->
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <content />
      <footer-bar />
    </el-container>
  </el-container>
</template>

<script setup>
import { REDIRECT_HOME_PATH } from '@/const/router'
import { filterUrl } from '@/router/helper/utils'
import useConfigStore from '@/store/modules/config'
import useAuthStore from '@/store/modules/auth'
import AsideMenu from '@/layout/components/menu/aside-menu'
import MobileMenu from '@/layout/components/menu/mobile-menu'
import MenuTitle from '@/layout/components/menu/menu-title'
import HeaderBar from '@/layout/components/header'
import Content from '@/layout/components/content'
import FooterBar from '@/layout/components/footer'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()
const authStore = useAuthStore()

const parentActiveMenu = ref({})
const childrenMenus = ref([])
const childrenActivePath = ref('')

const isMobile = computed(() => configStore.isMobile)
const globalConfig = computed(() => configStore.globalConfig)
const menuList = computed(() => authStore.menuList)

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

  if (!item.children || !item?.children?.length) {
    router.push(item.path)
  }
}
</script>

<style scoped lang="scss">
@import './fix.scss';
@import './index.scss';
</style>
