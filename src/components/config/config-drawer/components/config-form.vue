<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 11:16:33
 * @LastEditTime: 2026-04-08 21:30:19
 * @LastEditors: Xujianchen
 * @Description: 全局配置表单
-->
<template>
  <el-form label-width="130px" label-position="left">
    <el-divider>
      <div class="flex">
        <icon name="layout" svg />
        <span class="setting-subtitle">{{ $t('layouts.layoutStyle') }}</span>
      </div>
    </el-divider>
    <layout-thumbnail />
    <el-divider>
      <div class="flex">
        <icon name="skin" svg />
        <span class="setting-subtitle">{{ $t('layouts.globalTheme') }}</span>
      </div>
    </el-divider>
    <el-form-item :label="$t('layouts.themeColor')">
      <toggle-color v-model="globalConfig.primaryColor" component="color-picker" />
    </el-form-item>
    <el-form-item :label="$t('layouts.darkMode')">
      <div @click="(e) => handleUpdateConfig('theme', globalConfig.theme, e)">
        <el-switch
          v-model="globalConfig.theme"
          inline-prompt
          active-icon="Moon"
          inactive-icon="Sunny"
          :active-value="Themes.Dark"
          :inactive-value="Themes.Light"
        />
      </div>
    </el-form-item>
    <el-form-item v-for="item in iconSwitches" :key="item.key" :label="$t(item.label)">
      <el-switch
        v-model="globalConfig[item.key]"
        inline-prompt
        :active-icon="item.activeIcon"
        :inactive-icon="item.inactiveIcon"
        @change="(value: boolean) => handleUpdateConfig(item.key, value)"
      />
    </el-form-item>
    <el-form-item v-for="item in booleanSwitches" :key="item.key" :label="$t(item.label)">
      <el-switch
        v-model="globalConfig[item.key]"
        inline-prompt
        :active-text="$t('common.yes')"
        :inactive-text="$t('common.no')"
        :active-value="true"
        :inactive-value="false"
        @change="(value: boolean) => handleUpdateConfig(item.key, value)"
      />
    </el-form-item>
    <el-divider style="margin-top: 40px; margin-bottom: 30px">
      <div class="flex">
        <icon name="setting" svg />
        <span class="setting-subtitle">{{ $t('layouts.interfaceSetting') }}</span>
      </div>
    </el-divider>
    <el-form-item :label="$t('layouts.language')">
      <toggle-language />
    </el-form-item>
    <el-form-item v-for="item in radioGroups" :key="item.key">
      <template #label>
        <tippy :tippy-props="tippyProps">{{ $t(item.label) }}</tippy>
      </template>
      <el-radio-group
        v-model="globalConfig[item.key]"
        @change="(value: string | ComponentSize) => handleUpdateConfig(item.key, value)"
      >
        <el-radio-button
          v-for="opt in item.options"
          :key="opt.value"
          :value="opt.value"
        >{{ $t(opt.label) }}</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item v-for="item in numberInputs" :key="item.key" :label="$t(item.label)">
      <el-input-number
        v-model.number="globalConfig[item.key]"
        :min="item.min"
        :disabled="item.key === 'asideWidth' && isDisabled"
        style="width: 140px"
        @change="(value: number) => handleUpdateConfig(item.key, value)"
      />
    </el-form-item>
    <el-form-item v-for="item in tippySwitches" :key="item.key">
      <template #label>
        <tippy :tippy-props="tippyProps">{{ $t(item.label) }}</tippy>
      </template>
      <el-switch
        v-model="globalConfig[item.key]"
        inline-prompt
        :active-text="$t('common.yes')"
        :inactive-text="$t('common.no')"
        :active-value="true"
        :inactive-value="false"
        @change="(value: boolean) => handleUpdateConfig(item.key, value)"
      />
    </el-form-item>
    <el-form-item :label="$t('layouts.footerVisible')">
      <el-switch
        v-model="globalConfig.footerVisible"
        inline-prompt
        :active-text="$t('common.yes')"
        :inactive-text="$t('common.no')"
        :active-value="true"
        :inactive-value="false"
        @change="(value: boolean) => handleUpdateConfig('footerVisible', value)"
      />
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { ComponentSize, BaseConfigState, LayoutsType } from '@/stores/types/config'
import { Themes, Layouts, TransitionName } from '@/constant'
import { useConfigStore } from '@/stores/modules/config'
import Tippy from '@/components/tippy/index.vue'
import ToggleColor from '@/components/config/toggle-color/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
import LayoutThumbnail from './layout-thumbnail.vue'

const props = defineProps<{
  clickAfterClose?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.config)
const tippyProps = computed(() => ({ theme: globalConfig.value.theme }))
const isDisabled = computed(() =>
  ([Layouts.Columns, Layouts.Horizontal] as LayoutsType[]).includes(globalConfig.value.layout as LayoutsType)
)

// 配置项数据 - 可复用的表单项
const iconSwitches: { key: 'isWeakMode' | 'isGreyMode'; label: string; activeIcon: string; inactiveIcon: string }[] = [
  { key: 'isWeakMode', label: 'layouts.weakMode', activeIcon: 'MoonNight', inactiveIcon: 'Sunrise' },
  { key: 'isGreyMode', label: 'layouts.greyMode', activeIcon: 'View', inactiveIcon: 'Hide' },
]

const booleanSwitches: { key: 'isDarkAside' | 'tabsViewVisible' | 'breadcrumbVisible'; label: string }[] = [
  { key: 'isDarkAside', label: 'layouts.darkAside' },
  { key: 'tabsViewVisible', label: 'layouts.tags' },
  { key: 'breadcrumbVisible', label: 'layouts.breadcrumb' },
]

const radioGroups: { key: 'size' | 'transitionName'; label: string; options: { label: string; value: string }[] }[] = [
  {
    key: 'size',
    label: 'layouts.componentSize',
    options: [
      { label: 'layouts.componentSizeDefault', value: 'default' },
      { label: 'layouts.componentSizeSmall', value: 'small' },
      { label: 'layouts.componentSizeLarge', value: 'large' },
    ],
  },
  {
    key: 'transitionName',
    label: 'layouts.routerTransition',
    options: [
      { label: 'layouts.rightSlide', value: TransitionName.SlideRight },
      { label: 'layouts.opacity', value: TransitionName.Opacity },
    ],
  },
]

const numberInputs: { key: 'asideWidth' | 'maxMessageCount'; label: string; min: number }[] = [
  { key: 'asideWidth', label: 'layouts.asideWidth', min: 200 },
  { key: 'maxMessageCount', label: 'layouts.messageMax', min: 1 },
]

const tippySwitches: { key: 'collapsed' | 'accordionMode' | 'isBlur'; label: string }[] = [
  { key: 'collapsed', label: 'layouts.menuCollapse' },
  { key: 'accordionMode', label: 'layouts.menuAccordion' },
  { key: 'isBlur', label: 'layouts.blurBackground' },
]

const handleUpdateConfig = (
  key: keyof BaseConfigState,
  value: BaseConfigState[keyof BaseConfigState],
  event?: MouseEvent
) => {
  configStore.setConfig(key, value, event)
  if (props.clickAfterClose) {
    emit('close')
  }
}
</script>

<style scoped lang="scss">
.setting {
  &-subtitle {
    margin-left: 20px;
  }
}
</style>
