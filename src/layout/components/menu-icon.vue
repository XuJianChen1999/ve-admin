<template>
  <icon
    v-show="meta.icon"
    :name="!isRef(meta.icon) ? meta.icon : meta.icon.value"
    :type="meta.iconType"
    :style="{ 'margin-right': meta.iconType === 'svg' ? '5px' : 0 }"
    :size="size"
  />
</template>

<script setup>
import { isRef } from 'vue'

defineProps({
  meta: Object,
  size: {
    type: [Number, String],
    default: 18,
  },
})
</script>
