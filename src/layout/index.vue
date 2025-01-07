<template>
  <component
    :is="layoutComponents[globalConfig.layout]"
    :global-config="globalConfig"
    :keep-alive-list="keepAliveList"
    :is-show-route="isShowRoute"
    :menu-list="menuList"
  />
</template>

<script setup>
import { filterUrl } from '@/router/helper/utils'
import { isMobileDev } from '@/utils/regexp'
import { LAYOUTS } from '@/store/const'
import useConfigStore from '@/store/modules/config'
import useKeepAliveStore from '@/store/modules/keep-alive'
import useAuthStore from '@/store/modules/auth'
import LayoutDefault from './default'
import LayoutColumns from './columns'
import LayoutHorizontal from './horizontal'
import LayoutClassic from './classic'

const configStore = useConfigStore()
const keepAliveStore = useKeepAliveStore()
const authStore = useAuthStore()

const globalConfig = computed(() => configStore.globalConfig)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)
const isShowRoute = computed(() => keepAliveStore.isShowRoute)
const menuList = computed(() => filterUrl(authStore.menuList))

const layoutComponents = {
  [LAYOUTS.Default]: LayoutDefault,
  [LAYOUTS.Columns]: LayoutColumns,
  [LAYOUTS.Horizontal]: LayoutHorizontal,
  [LAYOUTS.Classic]: LayoutClassic,
}

onMounted(() => {
  isMobileDevice()
  window.addEventListener('resize', isMobileDevice)
})

onUnmounted(() => window.removeEventListener('resize', isMobileDevice))

function isMobileDevice() {
  const isMobile = isMobileDev()
  configStore.setIsMobile(isMobile)
  configStore.setConfig(
    'isCollapse',
    document.body.clientWidth <= 900 || isMobile,
  )
}

provide('globalConfig', globalConfig)
provide('isShowRoute', isShowRoute)
provide('menuList', menuList)
provide('keepAliveList', keepAliveList)
</script>
