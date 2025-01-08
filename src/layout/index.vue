<template>
  <component :is="layoutComponents[globalConfig.layout]" />
</template>

<script setup>
import { isMobileDev } from '@/utils/regexp'
import { LAYOUTS } from '@/store/const'
import useConfigStore from '@/store/modules/config'
import LayoutDefault from './default'
import LayoutColumns from './columns'
import LayoutHorizontal from './horizontal'
import LayoutClassic from './classic'

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)

const layoutComponents = {
  [LAYOUTS.Default]: LayoutDefault,
  [LAYOUTS.Columns]: LayoutColumns,
  [LAYOUTS.Classic]: LayoutClassic,
  [LAYOUTS.Horizontal]: LayoutHorizontal,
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
</script>
