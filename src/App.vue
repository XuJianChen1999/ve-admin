<!--
 * @Author: Xujianchen
 * @Date: 2026-01-21 22:02:56
 * @LastEditTime: 2026-02-11 09:17:13
 * @LastEditors: Xujianchen
 * @Description: 
-->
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
import { ThemeKeys, SupportLanguages } from '@/constant'
import {
  addDarkClass,
  addDarkAsideClass,
  toggleWeakOrGreyMode,
  togglePrimaryColor,
  setProperty,
} from '@/utils/style'
import useConfigStore from '@/stores/modules/config'
import zhCn from 'element-plus/es/locale/lang/zh-cn.mjs'
import en from 'element-plus/es/locale/lang/en.mjs'

const configStore = useConfigStore()
const breakpoints = useBreakpoints(breakpointsTailwind)

const config = computed(() => configStore.config)
const isDark = computed(() => configStore.isDark)
const locale = computed(() => (config.value.lang === SupportLanguages.Zh ? zhCn : en))

const isMobileDevice = breakpoints.smaller('md')

onMounted(() => {
  initStyle()
  useEventListener(window, 'resize', handleResize)
})

const initStyle = () => {
  const globalConfig = config.value
  togglePrimaryColor(globalConfig[ThemeKeys.PrimaryColorKey])
  setProperty('--el-border-radius-base', `${globalConfig.componentRadius}px`)
  isDark.value && addDarkClass(ThemeKeys.DarkKey)
  addDarkAsideClass(globalConfig.isDarkAside)

  globalConfig.isWeakMode && toggleWeakOrGreyMode('weak', true)
  globalConfig.isGreyMode && toggleWeakOrGreyMode('grey', true)
  globalConfig.isBlur && configStore.addBlurClass(true)
}

const handleResize = useDebounceFn(() => {
  configStore.setIsMobile(isMobileDevice.value)
  configStore.setConfig('collapsed', document.body.clientWidth <= 900 || isMobileDevice.value)
}, 500)
</script>
