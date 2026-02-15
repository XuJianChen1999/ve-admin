<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 11:16:33
 * @LastEditTime: 2026-01-29 09:37:28
 * @LastEditors: Xujianchen
 * @Description: 切换颜色(简单的模板就不用render了)
-->
<template>
  <el-dropdown v-if="component === 'dropdown'" v-bind="{ ...dropdownOptions }">
    <div class="icon-box">
      <icon :name="iconName" :size="iconSize" :svg="true" />
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item disabled>
          当前：{{ config[ThemeKeys.PrimaryColorKey] }}
        </el-dropdown-item>
        <el-dropdown-item
          v-for="item in predefine"
          :key="item"
          :command="item"
          @click="handleChange(item)"
        >
          <div :class="['color-box flex', { active: item === modelValue }]">
            <div class="color-item" :style="{ backgroundColor: item }"></div>
            <span>{{ item }}</span>
          </div>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <el-color-picker
    v-else
    v-model="modelValue"
    v-bind="{ ...colorPickerConfig }"
    @change="handleChange"
  />
</template>

<script setup lang="ts">
import {
  ElDropdown as ElDropdownComponent,
  ElColorPicker as ElColorPickerComponent,
} from 'element-plus'
import { ThemeKeys } from '@/constant'
// import {}
import useConfigStore from '@/stores/modules/config'

type ElDropdownProps = ExtractPropTypes<typeof ElDropdownComponent.props>
type ColorPickerProps = ExtractPropTypes<typeof ElColorPickerComponent.props>
type ToggleColorComponent = 'dropdown' | 'color-picker'

const modelValue = defineModel<string>({ default: '' })
const props = withDefaults(
  defineProps<{
    component?: ToggleColorComponent // 组件类型
    predefine?: string[] // 预定义颜色
    iconName?: string // 图标
    iconSize?: string | number // 图标大小
    svg?: boolean // 是否为svg图标
    dropdownOptions?: Partial<ElDropdownProps> // dropdown配置
    colorPickerOptions?: Partial<ColorPickerProps> // color-picker配置
  }>(),
  {
    predefine: () => ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff'],
    iconName: 'highlight',
    component: 'dropdown',
    iconSize: 20,
    svg: true,
  }
)
const emits = defineEmits<{
  (e: 'change', value: string): void
}>()

const configStore = useConfigStore()

const config = computed(() => configStore.config)
const colorPickerConfig = computed(() => ({
  predefine: props.predefine,
  ...props.colorPickerOptions,
}))

const handleChange = (item: string) => {
  configStore.setConfig(ThemeKeys.PrimaryColorKey, item)
  modelValue.value = item
  emits('change', item)
}
</script>

<style scoped lang="scss">
.color-box {
  &.active {
    color: var(--el-color-primary);
  }
}
.color-item {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  margin-right: 8px;
}
</style>
