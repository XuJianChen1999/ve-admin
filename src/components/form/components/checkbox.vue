<template>
  <el-checkbox-group
    v-bind="$attrs"
    :model-value="modelValue"
    @change="handleChange"
  >
    <el-checkbox
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-checkbox-group>
</template>

<script setup>
const modelValue = defineModel({
  type: Array,
  default: [],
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
