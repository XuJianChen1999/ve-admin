<!--
 * @Author: Xujianchen
 * @Date: 2025-01-06 14:42:14
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-08 15:20:01
 * @Description: layout横向通栏布局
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
        :unique-opened="globalConfig.accordionMode"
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
    <content />
    <footer-bar />

    <mobile-menu v-if="isMobile" :menus="menuList" />
  </el-container>
</template>

<script setup>
import { SPECIAL_ROUTE_TYPE } from '@/const/router'
import useConfigStore from '@/store/modules/config'
import useAuthStore from '@/store/modules/auth'
import AsideMenu from '@/layout/components/menu/aside-menu'
import ToolBar from '@/layout/components/tool-bar'
import MobileMenu from '@/layout/components/menu/mobile-menu'
import Content from '@/layout/components/content'
import FooterBar from '@/layout/components/footer'

const router = useRouter()
const configStore = useConfigStore()
const authStore = useAuthStore()

const menuList = computed(() => authStore.menuList)
const isMobile = computed(() => configStore.isMobile)
const globalConfig = computed(() => configStore.globalConfig)

function handleClickMenu(item) {
  if (item.meta.type === SPECIAL_ROUTE_TYPE.LINK) {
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
