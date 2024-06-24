<!--
 * @Author: Xujianchen
 * @Date: 2024-06-24 15:26:44
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-24 15:47:30
-->
<template>
  <el-dialog
    :model-value="modelValue"
    :show-close="false"
    :fullscreen="isFullscreen"
    :width="dialogWidth"
    v-bind="$attrs"
    @close="updateModelValue({ emit })"
    @open="emit('open')"
  >
    <template #header>
      <slot name="header">
        <span class="title">{{ title }}</span>
      </slot>
      <div class="header-btn">
        <icon
          v-if="fullscreen"
          :name="isFullscreen ? BottomRight : FullScreen"
          @click="isFullscreen = !isFullscreen"
        />
        <icon v-if="showClose" :name="Close" @click="close" />
      </div>
    </template>
    <slot />
    <template #footer>
      <slot name="footer">
        <el-button>{{ cancelText }}</el-button>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup>
import { BottomRight, FullScreen, Close } from '@element-plus/icons-vue'
import { ModalProps, ModalEmits } from '@/const/modal'
import { updateModelValue } from '@/utils/utils'
import useConfigStore from '@/store/config'
import Icon from '@/component/icon'

defineProps({
  ...ModalProps,
  cancelText: {
    type: String,
    default: '关闭',
  },
})
const emit = defineEmits(ModalEmits)

const isFullscreen = ref(false)

const dialogWidth = computed(() => `${useConfigStore().isMobile ? 90 : 50}%`)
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
