<template>
  <el-config-provider
    :size="globalConfig.size"
    :locale="zhCn"
    :message="{ max: globalConfig.maxMessageCount }"
  >
    <router-view />
  </el-config-provider>
</template>

<script setup>
import { addThemeClass, changeAsideTheme, setCssPropertyValue } from './app/style'
import { DARK_THEME, PRIMARY_COLOR_KEY } from './const/theme'
import useConfigStore from './store/config'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)
const isDark = computed(() => configStore.isDark)

configStore.setConfig(PRIMARY_COLOR_KEY, globalConfig.value.primaryColor)
isDark.value && addThemeClass(DARK_THEME)

changeAsideTheme(globalConfig.value.isDarkAside)
// setCssPropertyValue('--el-menu-item-height', '40px')
// setCssPropertyValue('--el-menu-sub-item-height', '40px')
</script>
