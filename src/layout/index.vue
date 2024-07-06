<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 10:45:23
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-07-06 11:59:33
 * @Description: 
-->
<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <el-main class="main-box">
        <router-view v-slot="{ Component, route }">
          <transition name="fade-transform" mode="out-in">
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
      <footer v-show="globalConfig.isShowFooter" class="footer">xxx版权所有</footer>
    </el-container>
  </el-container>
</template>

<script setup>
import { getDynamicMenus, filterUrl } from '@/router/utils'
import { isMobileDev } from '@/utils/regexp'
import useConfigStore from '@/store/config'
import useKeepAliveStore from '@/store/keep-alive'
import HeaderBar from './header'
import AsideBar from './aside'
import IframeView from './components/iframe'

const configStore = useConfigStore()
const keepAliveStore = useKeepAliveStore()

const globalConfig = computed(() => configStore.globalConfig)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)
const isShowRoute = computed(() => keepAliveStore.isShowRoute)

const menuList = ref([])
const wrapperMap = new Map()

onMounted(() => {
  getAsideMenus()
  isMobileDevice()
  window.addEventListener('resize', isMobileDevice)
})

onUnmounted(() => window.removeEventListener('resize', isMobileDevice))

function getAsideMenus() {
  const menus = getDynamicMenus()
  const filterMenus = filterUrl(menus)
  menuList.value = filterMenus

  return filterMenus
}

function isMobileDevice() {
  const isMobile = isMobileDev()
  configStore.setIsMobile(isMobile)
  configStore.setConfig('isCollapse', document.body.clientWidth <= 900 || isMobile)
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

<style lang="scss" scoped>
@import '@/assets/styles/fix-layout.scss';

.footer {
  height: 30px;
  line-height: 30px;
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
}
</style>
