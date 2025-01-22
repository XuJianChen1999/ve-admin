<template>
  <el-switch
    ref="switchRef"
    v-bind="$attrs"
    @change="(value) => emit('change', value)"
  >
    <template
      v-for="item in $attrs.slots"
      #[item.name]="scopedData"
      :key="item.name"
    >
      <component :is="item.content" v-bind="scopedData" />
    </template>
  </el-switch>
</template>

<script setup>
const emit = defineEmits(['change'])

const switchRef = ref(null)

defineExpose(
  new Proxy(
    {},
    {
      get(target, key) {
        return switchRef.value?.[key]
      },
      has(target, key) {
        return key in switchRef.value
      },
    },
  ),
)
</script>
