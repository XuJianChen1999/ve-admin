<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 11:16:33
 * @LastEditTime: 2026-04-08 21:30:54
 * @LastEditors: Xujianchen
 * @Description: 全局配置弹窗
-->
<template>
  <drawer
    v-model="modelValue"
    :title="title || $t('layouts.websiteConfig')"
    :size="size"
    blur
    @close="close"
  >
    <config-form :click-after-close="clickAfterClose" @close="close" />
    <div v-if="!isMobile" class="setting-close flex" @click="close">
      <icon name="Close" color="#fff" />
    </div>
    <template #footer>
      <el-button type="primary" :icon="renderIcon({ name: 'copy-document' })"
        >copy config</el-button
      >
    </template>
  </drawer>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { useConfigStore } from '@/stores/modules/config'
import Drawer from '@/components/drawer/index.vue'
import ConfigForm from './components/config-form.vue'

const modelValue = defineModel<boolean>({ default: false })
withDefaults(
  defineProps<{
    title?: string
    clickAfterClose?: boolean
  }>(),
  {
    title: '',
    clickAfterClose: false,
  }
)
const emit = defineEmits<{
  (e: 'close'): void
}>()

const configStore = useConfigStore()

const isMobile = computed(() => configStore.isMobile)
const size = computed(() => (isMobile.value ? '90%' : '400px'))

const close = () => {
  modelValue.value = false
  emit('close')
}
</script>

<style scoped lang="scss">
.setting {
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
