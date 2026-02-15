<template>
  <svg aria-hidden="true" class="svg-icon" :style="style">
    <use :xlink:href="symbolId" />
  </svg>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue'

defineOptions({ name: 'SvgIcon' })
const props = withDefaults(
  defineProps<{
    prefix?: string
    name: string | Function | object
    size?: number | string
    style?: CSSProperties
  }>(),
  {
    prefix: 'svg-icon',
    size: 18,
    style: () => ({}),
  }
)

const symbolId = computed<string>(() => {
  const p = props
  return `#${p.prefix}-${p.name}`
})
</script>

<style>
.svg-icon {
  width: 1em;
  height: 1em;
  fill: currentColor;
  overflow: hidden;
  cursor: pointer;
}
</style>
