<template>
  <div class="style-item">
    <div v-if="title" class="style-item__title">
      {{ title }}
    </div>
    <el-row :gutter="gutter">
      <el-col v-for="(col, index) in colList" :key="index" :lg="col.lg" :class="colClass">
        <el-space v-if="col.label" :size="injectedSize ?? size">
          <div class="style-item__label" :style="{ width: injectedLabelWidth ?? labelWidth }">
            {{ col.label }}
          </div>
          <component v-if="children[index]" :is="children[index]" />
        </el-space>
        <component v-else :is="children[index]" />
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, useSlots } from 'vue'
import { isArray, isNumber } from '@/utils/type'

type ColConfig = number | { label?: string; lg: number }

const props = withDefaults(
  defineProps<{
    title?: string
    size?: number
    labelWidth?: string
    cols?: number | number[] | ColConfig[]
    gutter?: number
    enableSpace?: boolean
    colClass?: string
  }>(),
  {
    title: '',
    cols: 2,
    gutter: 20,
    enableSpace: true,
  }
)
const slots = useSlots()

const injectedSize = inject<number | undefined>('size', undefined)
const injectedLabelWidth = inject<string | undefined>('labelWidth', undefined)

const children = computed(() => slots.default?.() || [])

const colList = computed(() => {
  const { cols } = props
  // 数字：cols=4
  if (isNumber(cols)) {
    const size = Math.floor(24 / cols)

    return Array(cols).fill({ lg: size })
  }

  // 数字数组：[12,12]
  if (isArray(cols) && isNumber(cols[0])) {
    return (cols as number[]).map((lg) => ({ lg }))
  }

  // 对象数组
  return (cols as ColConfig[]).map((item) => {
    if (isNumber(item)) {
      return { lg: item }
    }
    return item
  })
})
</script>

<style scoped lang="scss">
.style-item {
  width: 100%;

  &__title {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 500;
    color: var(--el-text-color-regular);
    white-space: nowrap;
  }

  &__label {
    white-space: nowrap;
    font-size: 12px;
    color: var(--mind-map-dark-color);
  }
}
</style>
