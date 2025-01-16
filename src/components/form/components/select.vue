<template>
  <el-select v-bind="$attrs" :model-value="modelValue" @change="handleChange">
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-select>
</template>

<script setup>
const modelValue = defineModel({ type: Array, default: () => [] })
const emit = defineEmits(['change'])
defineProps({
  options: {
    type: Array,
    default: () => [],
  },
})

function handleChange(value) {
  modelValue.value = value
  emit('change', value)
}
</script>
