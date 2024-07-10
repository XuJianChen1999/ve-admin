<!--
 * @Author: Xujianchen
 * @Date: 2024-06-24 15:26:44
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-07-10 11:37:06
-->
<template>
  <el-dialog :model-value="modelValue" :show-close="false" :fullscreen="isFullscreen" :width="dialogWidth"
    v-bind="$attrs" @close="close" @open="emit('open')">
    <template #header>
      <slot name="header">
        <span class="title">{{ title }}</span>
      </slot>
      <div class="header-btn">
        <icon v-if="showFullscreen" :name="isFullscreen ? 'BottomRight' : 'FullScreen'"
          @click="isFullscreen = !isFullscreen" />
        <icon v-if="showClose" name="Close" @click="close" />
      </div>
    </template>
    <slot v-if="!scrollable"></slot>
    <el-scrollbar v-else :height="height" :max-height="height" noresize>
      <slot></slot>
    </el-scrollbar>
    <template #footer>
      <slot v-if="showFooter" name="footer">
        <el-button @click="close">{{ cancelText }}</el-button>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup name="Modal">
import { ModalEmits } from '@/const/modal'
import useConfigStore from '@/store/config'
import Icon from '../icon'

defineOptions({ name: 'Modal' })
const modelValue = defineModel({ type: Boolean, default: false })
const props = defineProps({
  title: String,
  fullscreen: {
    type: Boolean,
    default: false,
  },
  showFullscreen: {
    type: Boolean,
    default: true,
  },
  showClose: {
    type: Boolean,
    default: true,
  },
  showFooter: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: '关闭',
  },
  scrollable: {
    type: Boolean,
    default: false,
  },
  height: {
    type: [String, Number],
    default: 600,
  },
})
const emit = defineEmits(ModalEmits)

const isFullscreen = ref(props.fullscreen)

const dialogWidth = computed(() => `${useConfigStore().isMobile ? 90 : 50}%`)

function close() {
  modelValue.value = false
  emit('close')
}
</script>

<style lang="scss" scoped>
.title {
  font-size: $font-size-large;
}

.header-btn {
  position: absolute;
  top: var(--el-dialog-padding-primary);
  right: var(--el-dialog-padding-primary);

  .el-icon {
    margin-left: $space-small;
    font-size: $font-size-large;
    cursor: pointer;
  }
}
</style>
