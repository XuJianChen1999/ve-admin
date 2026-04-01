<!--
 * @Author: Xujianchen
 * @Date: 2026-01-29 10:23:33
 * @LastEditTime: 2026-04-01 21:32:19
 * @LastEditors: Xujianchen
 * @Description: 切换语言
-->
<template>
  <el-dropdown :trigger="isMobile ? 'click' : 'hover'" @command="changeLang">
    <div class="icon-box">
      <icon name="translation" size="20" svg />
    </div>
    <template #dropdown>
      <el-dropdown-item
        v-for="item in languages"
        :key="item.lang"
        :command="item.lang"
        :disabled="config.lang === item.lang"
      >
        <template #icon size="14">
          <icon :name="item.iconName" svg />
        </template>
        {{ item.label }}
      </el-dropdown-item>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import type { SupportLanguagesType } from '@/stores/types/config'
import { useConfigStore } from '@/stores/modules/config'
import { useI18n } from 'vue-i18n'
import { SupportLanguages } from '@/constant'

const configStore = useConfigStore()
const { t } = useI18n()

const isMobile = computed(() => configStore.isMobile)
const config = computed(() => configStore.config)

const languages = [
  { iconName: 'zh', lang: SupportLanguages.Zh, label: t('layouts.chinese') },
  { iconName: 'en', lang: SupportLanguages.En, label: 'English' },
]

const changeLang = async (lang: SupportLanguagesType) => {
  await nextTick()
  configStore.setLanguage(lang)
}
</script>
