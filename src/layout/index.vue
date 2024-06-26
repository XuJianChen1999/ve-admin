<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <div class="admin-body el-container">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <keep-alive :include="keepAliveList">
              <component :is="Component" v-if="isShowRoute" :key="$route.fullPath" />
            </keep-alive>
          </transition>
        </router-view>
        <iframe-view />
      </div>
      <footer v-show="isShowFooter" class="footer">xxx版权所有</footer>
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

const isShowFooter = computed(() => configStore.globalConfig.isShowFooter)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)
const isShowRoute = computed(() => keepAliveStore.isShowRoute)

const menuList = ref([])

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
  console.log(filterMenus)
  return filterMenus
}

function isMobileDevice() {
  const isMobile = isMobileDev()
  configStore.setIsMobile(isMobile)
  configStore.setConfig('isCollapse', document.body.clientWidth <= 900 || isMobile)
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
