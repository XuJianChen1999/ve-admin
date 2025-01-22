<template>
  <el-time-picker
    ref="timePickerRef"
    v-bind="$attrs"
    @change="(value) => emit('change', value)"
    @blur="emit('blur')"
    @focus="emit('focus')"
    @clear="emit('clear')"
    @visible-change="(visibility) => emit('visible-change', visibility)"
  />
</template>

<script setup>
const emit = defineEmits(['change', 'blur', 'focus', 'clear', 'visible-change'])

const timePickerRef = ref(null)

defineExpose(
  new Proxy(
    {},
    {
      get(target, key) {
        return timePickerRef.value?.[key]
      },
      has(target, key) {
        return key in timePickerRef.value
      },
    },
  ),
)
</script>
