<template>
  <svg v-bind="$attrs" class="svg-icon" :style="getStyle" aria-hidden="true">
    <use :xlink:href="symbolId" />
  </svg>
</template>

<script setup>
defineOptions({ name: 'SvgIcon' })
const props = defineProps({
  prefix: {
    type: String,
    default: 'svg-icon',
  },
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [Number, String],
    default: 16,
  },
})

const symbolId = computed(() => {
  const p = props
  return `#${p.prefix}-${p.name}`
})
const getStyle = computed(() => {
  const size = props.size
  const s = `${size}`.replace('px', '').concat('px')
  return {
    width: s,
    height: s,
  }
})
</script>

<style>
.svg-icon {
  overflow: hidden;
  fill: currentcolor;
  vertical-align: -0.15em;
}
</style>
