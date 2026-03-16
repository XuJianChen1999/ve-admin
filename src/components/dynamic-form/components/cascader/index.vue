<template>
  <el-cascader :ref="changeRef" v-bind="$attrs" v-model="modelValue">
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData"></slot>
    </template>
  </el-cascader>
</template>

<script setup lang="ts">
import type { ComponentInstance } from 'vue'
import type { CalendarInstance } from 'element-plus'

defineOptions({ inheritAttrs: false })
const modelValue = defineModel<string | number | Array<any>>({ default: undefined })

const instance = getCurrentInstance()

const changeRef = (exposed: CalendarInstance) => {
  instance!.exposed = exposed
}

defineExpose({} as ComponentInstance<CalendarInstance>)
</script>
