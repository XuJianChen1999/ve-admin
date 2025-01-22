<template>
  <el-upload v-bind="$attrs">
    <template
      v-for="item in $attrs.slots"
      #[item.name]="scopedData"
      :key="item.name"
    >
      <component :is="item.content" v-bind="scopedData" />
    </template>
  </el-upload>
</template>

<script setup>
const uploadRef = ref(null)

defineExpose(
  new Proxy(
    {},
    {
      get(target, key) {
        return uploadRef.value?.[key]
      },
      has(target, key) {
        return key in uploadRef.value
      },
    },
  ),
)
</script>
