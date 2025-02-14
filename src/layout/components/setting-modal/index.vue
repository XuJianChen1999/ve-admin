<template>
  <drawer
    :model-value="modelValue"
    :show-close="false"
    size="330px"
    style="position: absolute"
    @close="close"
  >
    <template #header>
      <div class="setting-header flex" style="justify-content: space-between">
        <span>{{ title }}</span>
        <el-space>
          <el-button @click="close">关闭</el-button>
          <el-button
            type="primary"
            @click="(event) => configStore.resetConfig(event)"
            >重置</el-button
          >
        </el-space>
      </div>
    </template>
    <el-form>
      <el-divider>
        <div class="flex">
          <icon name="SwitchFilled" />
          <span class="setting-subtitle">布局样式</span>
        </div>
      </el-divider>
      <layout-style />
      <el-divider>
        <div class="flex">
          <icon name="Brush" />
          <span class="setting-subtitle">全局主题</span>
        </div>
      </el-divider>
      <el-form-item label="主题颜色">
        <el-color-picker
          v-model="globalConfig.primaryColor"
          :predefine="[
            '#ff4500',
            '#ff8c00',
            '#ffd700',
            '#90ee90',
            '#00ced1',
            '#1e90ff',
          ]"
          @change="(value) => configStore.setConfig(PRIMARY_COLOR_KEY, value)"
        />
      </el-form-item>
      <el-form-item label="暗黑模式">
        <div
          @click="
            (e) => configStore.setConfig(THEME_KEY, globalConfig.theme, e)
          "
        >
          <el-switch
            v-model="globalConfig.theme"
            inline-prompt
            active-icon="Moon"
            inactive-icon="Sunny"
            :active-value="DARK_THEME"
            :inactive-value="LIGHT_THEME"
          />
        </div>
      </el-form-item>
      <el-form-item label="色弱模式">
        <el-switch
          v-model="globalConfig.isWeakMode"
          inline-prompt
          active-icon="MoonNight"
          inactive-icon="Sunrise"
          @change="(value) => configStore.setConfig('isWeakMode', value)"
        />
      </el-form-item>
      <el-form-item label="灰色模式">
        <el-switch
          v-model="globalConfig.isGreyMode"
          inline-prompt
          active-icon="View"
          inactive-icon="Hide"
          @change="(value) => configStore.setConfig('isGreyMode', value)"
        />
      </el-form-item>
      <el-form-item label="暗黑侧边栏">
        <el-switch
          v-model="globalConfig.isDarkAside"
          @change="(value) => configStore.setConfig('isDarkAside', value)"
        />
      </el-form-item>
      <el-divider style="margin-top: 40px; margin-bottom: 30px">
        <div class="flex">
          <icon name="Setting" />
          <span class="setting-subtitle">界面设置</span>
        </div>
      </el-divider>
      <el-form-item label="控件大小">
        <el-radio-group
          v-model="globalConfig.size"
          @change="(value) => configStore.setConfig('size', value)"
        >
          <el-radio-button
            v-for="item in sizes"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="语言">
        <el-radio-group v-model="globalConfig.lang" disabled>
          <el-radio-button label="中文" value="zhCn" />
          <el-radio-button label="English" value="enUs" />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="菜单logo">
        <el-radio-group
          v-model="globalConfig.type"
          @change="(value) => configStore.setConfig('type', value)"
        >
          <el-radio-button label="svg" value="svg" />
          <el-radio-button label="文字" value="text" />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="页面切换动画">
        <el-radio-group
          v-model="globalConfig.transitionName"
          @change="(value) => configStore.setConfig('transitionName', value)"
        >
          <el-radio-button label="右滑" value="slide-right" />
          <el-radio-button label="透明" value="opacity" />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="菜单宽度">
        <el-input-number
          v-model.number="globalConfig.asideWidth"
          :min="200"
          :disabled="isDisabled"
          style="width: 140px"
          @change="(value) => configStore.setConfig('asideWidth', value)"
        />
      </el-form-item>
      <el-form-item label="消息最大展示数量">
        <el-input-number
          v-model.number="globalConfig.maxMessageCount"
          :min="1"
          disabled
          style="width: 140px"
        />
      </el-form-item>
      <el-form-item label="菜单折叠">
        <el-switch
          v-model="globalConfig.isCollapse"
          inline-prompt
          active-text="是"
          inactive-text="否"
          @change="(value) => configStore.setConfig('isCollapse', value)"
        />
      </el-form-item>
      <el-form-item label="标签栏">
        <el-switch
          v-model="globalConfig.isShowTab"
          inline-prompt
          active-text="是"
          inactive-text="否"
          :active-value="true"
          :inactive-value="false"
          @change="(value) => configStore.setConfig('isShowTab', value)"
        />
      </el-form-item>
      <el-form-item label="面包屑">
        <el-switch
          v-model="globalConfig.isShowBreadcrumb"
          inline-prompt
          active-text="是"
          inactive-text="否"
          :active-value="true"
          :inactive-value="false"
          @change="(value) => configStore.setConfig('isShowBreadcrumb', value)"
        />
      </el-form-item>
      <el-form-item label="手风琴">
        <el-switch
          v-model="globalConfig.accordionMode"
          inline-prompt
          active-text="是"
          inactive-text="否"
          :active-value="true"
          :inactive-value="false"
          @change="(value) => configStore.setConfig('accordionMode', value)"
        />
      </el-form-item>
      <el-form-item label="背景模糊">
        <el-switch
          v-model="globalConfig.isBlur"
          inline-prompt
          active-text="是"
          inactive-text="否"
          :active-value="true"
          :inactive-value="false"
          @change="(value) => configStore.setConfig('isBlur', value)"
        />
      </el-form-item>
      <el-form-item label="展示页脚">
        <el-switch
          v-model="globalConfig.isShowFooter"
          inline-prompt
          active-text="是"
          inactive-text="否"
          :active-value="true"
          :inactive-value="false"
          @change="(value) => configStore.setConfig('isShowFooter', value)"
        />
      </el-form-item>
    </el-form>
    <div class="setting-close flex" @click="close">
      <icon name="Close" />
    </div>
  </drawer>
</template>

<script setup>
import {
  componentSizes,
  componentSizeMap,
} from 'element-plus/es/constants/size'
import {
  PRIMARY_COLOR_KEY,
  THEME_KEY,
  LIGHT_THEME,
  DARK_THEME,
} from '@/const/theme'
import { ModalEmits } from '@/components/modal/emit'
import { LAYOUTS } from '@/store/const'
import useConfigStore from '@/store/modules/config'
import Drawer from '@/components/modal/drawer'
import LayoutStyle from '@/layout/components/layout-style'

const modelValue = defineModel({ type: Boolean, default: false })
defineProps({
  title: {
    type: String,
    default: '系统配置',
  },
})
const emit = defineEmits(ModalEmits)

const configStore = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)
const isDisabled = computed(() =>
  [LAYOUTS.Columns, LAYOUTS.Horizontal].includes(globalConfig.value.layout),
)

const sizes = transformElSizes()

function close() {
  modelValue.value = false
  emit('close')
}

// 根据element-plus配置动态生成组件大小数据
function transformElSizes() {
  const res = componentSizes.filter(Boolean).map((size) => {
    Object.keys(componentSizeMap).forEach((key) => {
      if (componentSizeMap[key] === size) {
        size = key
      }
    })
    return {
      label: componentSizeMap[size],
      value: size,
    }
  })

  const sortedData = res.slice().sort((a, b) => a.label - b.label)
  const maxLabel = sortedData[sortedData.length - 1].label
  const minLabel = sortedData[0].label
  const labelMap = {
    [maxLabel]: '大',
    [minLabel]: '小',
  }
  const result = sortedData.map((item) => ({
    label: labelMap[item.label] || '中',
    value: item.value,
  }))

  return result
}
</script>

<style scoped lang="scss">
:deep(.el-form-item) {
  align-items: center;
  justify-content: space-between;
}

:deep(.el-form-item__content) {
  flex: none;
}

:deep(.drawer-header) {
  .el-drawer__header {
    margin-bottom: 0 !important;
    padding: 0 !important;
  }
}

.setting {
  &-header {
    padding: var(--el-drawer-padding-primary);
  }
  &-subtitle {
    margin-left: $space-small-s;
  }
  &-close {
    position: fixed;
    top: 200px;
    left: calc(100% - 370px);
    width: 40px;
    height: 40px;
    z-index: 1001;
    cursor: pointer;
    transition: all 0.3s;
    background-color: var(--el-color-primary);
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    justify-content: center;
  }
}
</style>
