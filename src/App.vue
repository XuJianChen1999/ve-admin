<template>
  <el-config-provider
    :size="config.size"
    :locale="locale"
    :message="{ max: config.maxMessageCount, plain: true }"
  >
    <router-view />
  </el-config-provider>
</template>

<script setup lang="ts">
import { ThemeKeys, SupportLanguages } from '@/constant'
import {
  addDarkClass,
  addDarkAsideClass,
  toggleWeakOrGreyMode,
  setCssPropertyValue,
} from '@/utils/style'
import useConfigStore from '@/stores/modules/config'
import zhCn from 'element-plus/es/locale/lang/zh-cn.mjs'
import en from 'element-plus/es/locale/lang/en.mjs'

const configStore = useConfigStore()

const config = computed(() => configStore.config)
const isDark = computed(() => configStore.isDark)
const locale = computed(() => (config.value.lang === SupportLanguages.Zh ? zhCn : en))

onMounted(() => initStyle())

const initStyle = () => {
  const globalConfig = config.value

  setCssPropertyValue('--el-border-radius-base', `${globalConfig.componentRadius}px`)
  configStore.setConfig(ThemeKeys.PrimaryColorKey, globalConfig[ThemeKeys.PrimaryColorKey])
  isDark.value && addDarkClass(ThemeKeys.DarkKey)
  addDarkAsideClass(globalConfig.isDarkAside)

  globalConfig.isWeakMode && toggleWeakOrGreyMode('weak', true)
  globalConfig.isGreyMode && toggleWeakOrGreyMode('grey', true)
  globalConfig.isBlur && configStore.addBlurClass(true)
}
</script>
