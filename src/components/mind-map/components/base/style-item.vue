<template>
  <el-row :gutter="gutter">
    <el-col v-for="(col, index) in colList" :key="index" :lg="col.lg" :class="colClass">
      <el-space v-if="col.label" :size="size">
        <span class="style-item__label">
          {{ col.label }}
        </span>
        <component v-if="children[index]" :is="children[index]" />
      </el-space>
      <component v-else :is="children[index]" />
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'

type ColConfig = number | { label?: string; lg: number }

const props = withDefaults(
  defineProps<{
    cols?: number | number[] | ColConfig[]
    gutter?: number
    size?: number
    enableSpace?: boolean
    colClass?: string
  }>(),
  {
    cols: 2,
    gutter: 20,
    enableSpace: true,
  }
)

const slots = useSlots()

const children = computed(() => {
  return slots.default?.() || []
})

const colList = computed(() => {
  // 数字：cols=4
  if (typeof props.cols === 'number') {
    const size = Math.floor(24 / props.cols)

    return Array(props.cols).fill({
      lg: size,
    })
  }

  // 数字数组：[12,12]
  if (Array.isArray(props.cols) && typeof props.cols[0] === 'number') {
    return (props.cols as number[]).map((lg) => ({
      lg,
    }))
  }

  // 对象数组
  return (props.cols as ColConfig[]).map((item) => {
    if (typeof item === 'number') {
      return { lg: item }
    }
    return item
  })
})
</script>

<style scoped>
.style-item__label {
  white-space: nowrap;
  font-size: 12px;
  color: var(--el-text-color-regular);
}
</style>
