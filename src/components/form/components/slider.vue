<template>
  <el-slider
    v-bind="$attrs"
    @change="(value) => emit('change', value)"
    @input="(value) => emit('input', value)"
  />
</template>

<script setup>
const emit = defineEmits(['change', 'input'])
</script>
