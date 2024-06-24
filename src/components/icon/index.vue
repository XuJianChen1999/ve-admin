<template>
  <el-icon v-if="type === 'el-icon'" :style="customStyle" @click="emit('click')">
    <component :is="name" />
  </el-icon>
  <svg-icon v-else :style="customStyle" :name="name" @click="emit('click')" />
</template>

<script setup>
import useConfigStore from '@/store/config'
import SvgIcon from './svg-icon'

const props = defineProps({
  name: [Object, Function, String],
  style: Object,
  type: {
    type: String,
    default: 'el-icon',
  },
  size: {
    type: [Number, String],
    default: 18,
  },
  color: String,
  // 颜色是否跟随主题色变化
  isFollowTheme: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['click'])

const customStyle = computed(() => {
  const p = props
  const size = p.size
  const typeStyle =
    p.type === 'el-icon' ? { fontSize: `${size}px` } : { width: `${size}px`, height: `${size}px` }
  return {
    color: p.color || (p.isFollowTheme ? useConfigStore().globalConfig.primaryColor : ''),
    ...typeStyle,
    ...p.style,
  }
})
</script>

<style>
.el-icon {
  cursor: pointer;
}
</style>
