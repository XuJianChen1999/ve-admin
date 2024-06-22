<template>
  <el-icon v-if="type === 'el-icon'" @click="emit('click')">
    <component :is="name" v-bind="$attrs" :style="style" />
  </el-icon>
  <template v-else>
    <svg-icon
      v-bind="{ ...$attrs, ...props }"
      :name="name"
      class="el-icon"
      @click="emit('click')"
    />
  </template>
</template>

<script setup>
import SvgIcon from './index'

const props = defineProps({
  name: [Object, Function, String],
  style: Object,
  // 类型： el-icon | svg
  type: {
    type: String,
    default: 'el-icon',
  },
})
const emit = defineEmits(['click'])
</script>

<style>
.el-icon {
  cursor: pointer;
}
</style>
