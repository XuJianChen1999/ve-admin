<template>
  <icon
    v-show="meta.icon"
    :name="meta.icon"
    :type="meta.iconType"
    :style="{ 'margin-right': rightSpace }"
    :size="size"
  />
</template>

<script setup>
import { isBoolean, isString } from '@/utils/type'

const props = defineProps({
  meta: Object,
  size: {
    type: [Number, String],
    default: 18,
  },
  insertSpace: {
    type: [String, Number, Boolean],
    default: '5px',
  },
})

const rightSpace = computed(() => {
  const space = props.insertSpace
  if (isBoolean(space) && !space) return 0
  if (isString(space) && space.includes('px')) {
    return space
  }
  return `${space}px`
})
</script>
