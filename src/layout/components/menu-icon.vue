<template>
  <icon
    v-show="meta.icon"
    :name="meta.icon"
    :type="meta.iconType"
    :style="{ 'margin-right': meta.iconType === 'svg' ? '5px' : 0 }"
    :size="size"
  />
</template>

<script setup>
defineProps({
  meta: Object,
  size: {
    type: [Number, String],
    default: 18,
  },
})
</script>
