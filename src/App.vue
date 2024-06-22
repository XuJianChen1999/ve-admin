<!--
 * @Author: Xujianchen
 * @Date: 2024-06-21 16:40:29
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-22 17:30:47
 * @Description: 
-->
<template>
  <el-config-provider :size="globalConfig.size" :locale="zhCn">
    <router-view />
  </el-config-provider>
</template>

<script setup>
import { addThemeClass } from './app/style'
import { DARK_THEME, PRIMARY_COLOR_KEY } from './const/theme'
import { transformElSizes } from './utils/utils'
import useConfigStore from './store/config'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)
const isDark = computed(() => configStore.isDark)

configStore.setConfig(PRIMARY_COLOR_KEY, globalConfig.value.primaryColor)
isDark.value && addThemeClass(DARK_THEME)

console.log(transformElSizes())
</script>
