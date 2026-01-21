<template>
  <drawer
    v-model="modelValue"
    :show-close="false"
    :size="size"
    blur
    style="position: absolute"
    @close="close"
  >
    <template #header>
      <div class="flex" style="justify-content: space-between">
        <span>{{ title || $t('layouts.websiteConfig') }}</span>
        <el-space>
          <el-button @click="close">{{ $t('common.close') }}</el-button>
          <el-button
            type="primary"
            @click="(event: MouseEvent) => configStore.resetConfig(event)"
            >{{ $t('common.reset') }}</el-button
          >
        </el-space>
      </div>
    </template>
    <el-form label-width="130px" label-position="left">
      <el-divider>
        <div class="flex">
          <icon name="SwitchFilled" />
          <span class="setting-subtitle">{{ $t('layouts.layoutStyle') }}</span>
        </div>
      </el-divider>
      <layout-thumbnail />
      <el-divider>
        <div class="flex">
          <icon name="Brush" />
          <span class="setting-subtitle">{{ $t('layouts.globalTheme') }}</span>
        </div>
      </el-divider>
      <el-form-item :label="$t('layouts.themeColor')">
        <el-color-picker
          v-model="globalConfig.primaryColor"
          :predefine="['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff']"
          @change="(value: string) => handleUpdateConfig(ThemeKeys.PrimaryColorKey, value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.darkMode')">
        <div @click="(e) => handleUpdateConfig(ThemeKeys.ThemeKey, globalConfig.theme, e)">
          <el-switch
            v-model="globalConfig.theme"
            inline-prompt
            active-icon="Moon"
            inactive-icon="Sunny"
            :active-value="ThemeKeys.DarkKey"
            :inactive-value="ThemeKeys.LightKey"
          />
        </div>
      </el-form-item>
      <el-form-item :label="$t('layouts.weakMode')">
        <el-switch
          v-model="globalConfig.isWeakMode"
          inline-prompt
          active-icon="MoonNight"
          inactive-icon="Sunrise"
          @change="(value: boolean) => handleUpdateConfig('isWeakMode', value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.greyMode')">
        <el-switch
          v-model="globalConfig.isGreyMode"
          inline-prompt
          active-icon="View"
          inactive-icon="Hide"
          @change="(value: boolean) => handleUpdateConfig('isGreyMode', value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.darkAside')">
        <el-switch
          v-model="globalConfig.isDarkAside"
          @change="(value: boolean) => handleUpdateConfig('isDarkAside', value)"
        />
      </el-form-item>
      <el-divider style="margin-top: 40px; margin-bottom: 30px">
        <div class="flex">
          <icon name="Setting" />
          <span class="setting-subtitle">{{ $t('layouts.interfaceSetting') }}</span>
        </div>
      </el-divider>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.componentSize') }}</tippy>
        </template>
        <el-radio-group
          v-model="globalConfig.size"
          @change="(value: ComponentSize) => handleUpdateConfig('size', value)"
        >
          <el-radio-button
            v-for="item in sizes"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-radio-group>
      </el-form-item>
      <el-form-item :label="$t('layouts.language')">
        <el-radio-group v-model="globalConfig.lang" disabled>
          <el-radio-button :label="$t('layouts.chinese')" value="zhCn" />
          <el-radio-button label="English" value="enUs" />
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.routerTransition') }}</tippy>
        </template>
        <el-radio-group
          v-model="globalConfig.transitionName"
          @change="(value: string) => handleUpdateConfig('transitionName', value)"
        >
          <el-radio-button :label="$t('layouts.rightSlide')" value="slide-right" />
          <el-radio-button :label="$t('layouts.opacity')" value="opacity" />
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.asideWidth') }}</tippy>
        </template>
        <el-input-number
          v-model.number="globalConfig.asideWidth"
          :min="200"
          :disabled="isDisabled"
          style="width: 140px"
          @change="(value: number) => handleUpdateConfig('asideWidth', value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.messageMax')">
        <el-input-number
          v-model.number="globalConfig.maxMessageCount"
          :min="1"
          style="width: 140px"
        />
      </el-form-item>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.menuCollapse') }}</tippy>
        </template>
        <el-switch
          v-model="globalConfig.collapsed"
          inline-prompt
          :active-text="$t('common.yes')"
          :inactive-text="$t('common.no')"
          @change="(value: boolean) => handleUpdateConfig('collapsed', value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.tags')">
        <el-switch
          v-model="globalConfig.tabsViewVisible"
          inline-prompt
          :active-text="$t('common.yes')"
          :inactive-text="$t('common.no')"
          :active-value="true"
          :inactive-value="false"
          @change="(value: boolean) => handleUpdateConfig('tabsViewVisible', value)"
        />
      </el-form-item>
      <el-form-item :label="$t('layouts.breadcrumb')">
        <el-switch
          v-model="globalConfig.breadcrumbVisible"
          inline-prompt
          :active-text="$t('common.yes')"
          :inactive-text="$t('common.no')"
          :active-value="true"
          :inactive-value="false"
          @change="(value: boolean) => handleUpdateConfig('breadcrumbVisible', value)"
        />
      </el-form-item>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.menuAccordion') }}</tippy>
        </template>
        <el-switch
          v-model="globalConfig.accordionMode"
          inline-prompt
          :active-text="$t('common.yes')"
          :inactive-text="$t('common.no')"
          :active-value="true"
          :inactive-value="false"
          @change="(value: boolean) => handleUpdateConfig('accordionMode', value)"
        />
      </el-form-item>
      <el-form-item>
        <template #label>
          <tippy :tippy-props="tippyProps">{{ $t('layouts.blurBackground') }}</tippy>
        </template>
        <el-switch
          v-model="globalConfig.isBlur"
          inline-prompt
          :active-text="$t('common.yes')"
          :inactive-text="$t('common.no')"
          :active-value="true"
          :inactive-value="false"
          @change="(value: boolean) => handleUpdateConfig('isBlur', value)"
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
    <div v-if="!isMobile" class="setting-close flex" @click="close">
      <icon name="Close" color="#fff" />
    </div>
  </drawer>
</template>

<script setup lang="ts">
import { ThemeKeys, Layouts } from '@/constant'
import type { ComponentSize, BaseConfigState, LayoutsType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'
import Drawer from '@/components/drawer/index.vue'
import Tippy from '@/components/tippy/index.vue'
import LayoutThumbnail from './layout-thumbnail.vue'

const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(
  defineProps<{
    title?: string
    clickAfterClose?: boolean
  }>(),
  {
    title: '',
    clickAfterClose: false,
  }
)
const emits = defineEmits<{
  (e: 'close'): void
}>()

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.config)
const isMobile = computed(() => configStore.isMobile)
const tippyProps = computed(() => ({ theme: globalConfig.value.theme }))
const isDisabled = computed(() =>
  ([Layouts.Columns, Layouts.Horizontal] as LayoutsType[]).includes(globalConfig.value.layout)
)
const size = computed(() => (isMobile.value ? '90%' : '400px'))

const sizes = [
  { label: '默认', value: 'default' },
  { label: '小', value: 'small' },
  { label: '大', value: 'large' },
]

const handleUpdateConfig = (
  key: keyof BaseConfigState,
  value: BaseConfigState[keyof BaseConfigState],
  event?: MouseEvent
) => {
  configStore.setConfig(key, value, event)
  if (props.clickAfterClose) {
    close()
  }
}

const close = () => {
  modelValue.value = false
  emits('close')
}
</script>

<style scoped lang="scss">
.setting {
  &-subtitle {
    margin-left: 20px;
  }
  &-close {
    position: fixed;
    top: 200px;
    left: calc(100% - 440px);
    width: 40px;
    height: 40px;
    z-index: 1001;
    cursor: pointer;
    transition: all 0.3s;
    background-color: var(--el-color-primary);
    border-top-left-radius: var(--el-border-radius-base);
    border-bottom-left-radius: var(--el-border-radius-base);
    justify-content: center;
  }
}
</style>
