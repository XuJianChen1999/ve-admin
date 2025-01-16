<template>
  <el-radio-group
    v-bind="$attrs"
    :model-value="modelValue"
    @change="handleChange"
  >
    <el-radio-button
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-radio-group>
</template>

<script setup>
const modelValue = defineModel({
  type: [String, Number, Boolean],
  default: null,
})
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
