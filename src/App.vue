<template>
  <el-config-provider
    :size="config.size"
    :locale="locale"
    :message="{ max: config.maxMessageCount }"
  >
    <router-view />
  </el-config-provider>
</template>

<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints, useDebounceFn, useEventListener } from '@vueuse/core'
import { SupportLanguages } from '@/constant'
import { useConfigStore } from '@/stores/modules/config'
import zhCn from 'element-plus/es/locale/lang/zh-cn.mjs'
import en from 'element-plus/es/locale/lang/en.mjs'

const configStore = useConfigStore()
const breakpoints = useBreakpoints(breakpointsTailwind)

const config = computed(() => configStore.config)
const locale = computed(() => (config.value.lang === SupportLanguages.Zh ? zhCn : en))

const isMobileDevice = breakpoints.smaller('md')

onMounted(() => {
  useEventListener(window, 'resize', handleResize)
})

const handleResize = useDebounceFn(() => {
  configStore.setIsMobile(isMobileDevice.value)
  configStore.setConfig('collapsed', document.body.clientWidth <= 900 || isMobileDevice.value)
}, 500)
</script>
