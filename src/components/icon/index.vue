<template>
  <el-icon v-if="type === 'el-icon'" :style="customStyle" @click="emit('click')">
    <component :is="name" />
  </el-icon>
  <template v-else>
    <svg-icon :style="customStyle" :name="name" @click="emit('click')" />
  </template>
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
  const typeStyle =
    p.type === 'el-icon'
      ? { fontSize: `${p.size}px` }
      : { width: `${p.size}px`, height: `${p.size}px` }
  return {
    color: p.color || (p.isFollowTheme ? useConfigStore().globalConfig.primaryColor : ''),
    fontSize: `${p.size}px`,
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
