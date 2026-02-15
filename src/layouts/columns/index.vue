<!--
 * @Author: Xujianchen
 * @Date: 2026-01-15 14:09:19
<<<<<<< HEAD
 * @LastEditTime: 2026-01-29 14:14:37
=======
 * @LastEditTime: 2026-01-26 09:54:43
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
 * @LastEditors: Xujianchen
 * @Description: 分栏布局
-->
<template>
  <el-container>
    <template v-if="!config.contentFullScreen">
      <!-- 第一级菜单 -->
      <div v-if="!isMobile" class="layout-columns__aside layout-aside">
        <div class="layout-columns__logo-wrap flex">
          <router-link :to="`/${REDIRECT_HOME_NAME}`">
            <icon name="logo" size="36" svg follow-theme />
          </router-link>
        </div>
        <div class="layout-columns__scroll">
          <el-scrollbar>
            <ul>
              <li
                v-for="item in menuList"
                :key="item.path"
                :class="[
                  { 'is-active': parentActiveMenu.path === item.path },
                  'layout-columns__li',
                ]"
                @click="initMenus(item)"
              >
                <icon
                  v-show="item?.meta?.icon"
                  :name="item?.meta?.icon"
                  :type="item?.meta?.iconType"
                />
                <tippy
                  :tippyProps="{
                    offset: [0, -5],
                    theme: config.theme,
                    placement: 'right',
                  }"
                >
                  {{ item?.meta?.title }}
                </tippy>
              </li>
            </ul>
          </el-scrollbar>
        </div>
      </div>
      <!-- 二级/子级 -->
      <div
        v-if="!isMobile && childrenMenus.length > 0"
        :style="{
          width: config.collapsed ? '70px' : addUnit(config.asideWidth),
        }"
        class="layout-columns__children-aside layout-columns__children-scrollbar-view"
      >
        <div v-show="!config.collapsed" class="layout-columns__children-aside-title">
          {{ parentActiveMenu?.meta?.title }}
        </div>
        <div class="layout-columns__scroll is-padding">
          <el-scrollbar>
            <el-menu
              :router="false"
              :default-active="childrenActivePath"
              :collapse="config.collapsed"
              :unique-opened="config.accordionMode"
              :collapse-transition="false"
              @select="(path: string) => (childrenActivePath = path)"
            >
              <aside-menu :menus="childrenMenus" />
            </el-menu>
          </el-scrollbar>
        </div>
      </div>
    </template>
    <!-- 移动端菜单 -->
    <mobile-menu :menus="menuList" />
    <!-- 主体 -->
    <el-container style="display: flex; flex-direction: column">
      <layout-header />
      <layout-content />
      <layout-footer />
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { addUnit } from '@/utils/style'
import { REDIRECT_HOME_NAME } from '@/constant/router'
import type { RouteItem } from '@/router/types'
import useAuthStore from '@/stores/modules/auth'
import useConfigStore from '@/stores/modules/config'
import Tippy from '@/components/tippy/index.vue'
import LayoutHeader from '@/layouts/components/header/index.vue'
import LayoutContent from '@/layouts/components/content/index.vue'
import LayoutFooter from '@/layouts/components/footer/index.vue'
import AsideMenu from '@/layouts/components/menu/aside-menu.vue'
import MobileMenu from '@/layouts/components/menu/mobile-menu.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const configStore = useConfigStore()

const menuList = computed(() => authStore.menuList)
const isMobile = computed(() => configStore.isMobile)
const config = computed(() => configStore.config)

const parentActiveMenu = ref<RouteItem>({})
const childrenMenus = ref<RouteItem[]>([])
const childrenActivePath = ref<string>('')

watch(
  [() => route.path, () => route.meta.breadcrumb],
  ([path, breadcrumb]) => {
    const breadcrumbItems = breadcrumb as RouteItem[]
    parentActiveMenu.value = breadcrumbItems?.[0] || {}
    childrenActivePath.value = path
    childrenMenus.value = breadcrumbItems?.[0]?.children || []
  },
  { immediate: true }
)

const initMenus = (item: RouteItem) => {
  parentActiveMenu.value = item
  childrenMenus.value = item.children as RouteItem[]

  if (!item.children || !item?.children?.length) {
    router.push(item.path as string)
  }
}
</script>

<style scoped lang="scss">
@use './index.scss';

:deep(.el-scrollbar__bar.is-vertical) {
  display: none !important;
}
</style>
