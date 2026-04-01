<template>
  <div class="icon-select">
    <el-select
      ref="selectRef"
      v-model="modelValue"
      :disabled="disabled"
      :clearable="clearable"
      :placeholder="placeholder"
      :size="selectSize"
      :popper-style="{ width: popperWidth }"
      :popper-class="mode === 'select' ? 'custom-icon-select-popper' : ''"
      @click.capture="handleOpen"
      @clear="handleClear"
    >
      <template #label v-if="modelValue">
        <slot name="label">
          <el-space :size="8">
            <icon :name="modelValue" :type="type" />
            <el-text truncated>{{ modelValue }}</el-text>
          </el-space>
        </slot>
      </template>
      <template #header v-if="mode === 'select'">
        <div :style="{ width: contentWidth }">
          <icon-select-content
            v-model="modelValue"
            :is-mobile="isMobile"
            mode="select"
            @select="handleSelect"
          />
        </div>
      </template>

      <el-option v-show="false" value="" label="" />
    </el-select>

    <Modal title="图标选择器" :show-footer="false" @close="handleClose">
      <icon-select-content
        v-model="modelValue"
        :is-mobile="isMobile"
        mode="modal"
        @select="handleSelect"
      />
    </Modal>
  </div>
</template>

<script setup lang="ts">
import type { ElSelect } from 'element-plus'
import type { ComponentSize } from '@/stores/types/config'
import type { IconType } from '@/stores/types/config'
import { IconTypeMap } from '@/constant'
import { useModal } from '@/hooks/useModal'
import { useConfigStore } from '@/stores/modules/config'
import IconSelectContent from './content.vue'

export interface IconSelectItem {
  name: string
  value: string
  iconType: IconType
}

const modelValue = defineModel<string>({ default: '' })
const props = withDefaults(
  defineProps<{
    placeholder?: string
    iconType?: IconType
    disabled?: boolean
    clearable?: boolean
    mode?: 'modal' | 'select'
    size?: ComponentSize
    width?: string
  }>(),
  {
    placeholder: '选择图标',
    iconType: IconTypeMap.ElIcon,
    disabled: false,
    clearable: true,
    mode: 'select',
    size: 'default',
    width: '260px',
  }
)
const emits = defineEmits<{
  (e: 'select', item: IconSelectItem): void
  (e: 'clear'): void
}>()

const configStore = useConfigStore()
const { Modal, open, close } = useModal()

const selectRef = ref<InstanceType<typeof ElSelect> | null>(null)
const keyword = ref<string>('')
const type = ref<IconType>(props.iconType)

const isMobile = computed(() => configStore.isMobile)
const selectSize = computed(() => props.size || configStore.config.size)
const popperWidth = computed(() => (isMobile.value ? '86%' : '440px'))
const contentWidth = computed(() => (isMobile.value ? '100%' : '420px'))

const handleOpen = (e: MouseEvent) => {
  const { mode, disabled } = props
  if (disabled) return

  if (mode === 'modal') {
    e.preventDefault()
    e.stopPropagation()
    selectRef.value?.blur()
    open()
  }
}

const handleSelect = (item: IconSelectItem) => {
  type.value = item.iconType
  modelValue.value = item.value

  emits('select', item)
  if (props.mode === 'select') {
    selectRef.value?.blur()
  } else {
    close()
  }
}

const handleClear = () => {
  modelValue.value = ''
  emits('clear')
}

const handleClose = () => {
  keyword.value = ''
  close()
}
</script>

<style lang="scss">
.custom-icon-select-popper {
  .el-select-dropdown__header {
    border-bottom: none !important;
  }
  .el-select-dropdown__list {
    display: none;
  }
}
</style>
<style scoped lang="scss">
.icon-select {
  width: v-bind('props.width');
  :deep(.el-select-dropdown__header) {
    border-bottom: none !important;
  }
  :deep(.el-select-dropdown__empty) {
    display: none;
  }
}

.dark {
  .icon-select__list li {
    box-shadow: 0 0 0 1px #333;
    &:hover {
      box-shadow: 0 0 1px 3px rgba(var(--el-color-primary), 1);
    }
    i {
      background-color: var(--el-bg-color);
    }
  }
}
</style>
