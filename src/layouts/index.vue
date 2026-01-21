<template>
  <component :is="LayoutComponents[config.layout]" />
</template>

<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
import { Layouts } from '@/constant'
import type { LayoutsType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'
import LayoutDefault from './default/index.vue'
import LayoutColumns from './columns/index.vue'
import LayoutClassic from './classic/index.vue'
import LayoutHorizontal from './horizontal/index.vue'

const configStore = useConfigStore()
const breakpoints = useBreakpoints(breakpointsTailwind)

const config = computed(() => configStore.config)
// const isMobile = computed(() => configStore.isMobile)

const LayoutComponents: Partial<Record<LayoutsType, Component>> = {
  [Layouts.Default]: LayoutDefault,
  [Layouts.Columns]: LayoutColumns,
  [Layouts.Classic]: LayoutClassic,
  [Layouts.Horizontal]: LayoutHorizontal,
}

onMounted(() => window.addEventListener('resize', handleResize))
onUnmounted(() => window.removeEventListener('resize', handleResize))

const handleResize = () => {
  const isMobileDevice = computed((): boolean => breakpoints.smaller('md').value)
  configStore.setIsMobile(isMobileDevice.value)
  configStore.setConfig(
    'collapsed',
    document.body.clientWidth <= 900 || isMobileDevice.value,
  )
}
</script>
