<template>
  <el-card shadow="never">
    <json-editor v-model="data" show-icon show-length show-line-number></json-editor>
  </el-card>
</template>

<script setup lang="ts">
const JsonEditor = defineAsyncComponent(() => import('@/components/json-editor/index.vue'))

const data = ref({
  status: 200,
  text: '',
  error: null,
  data: [
    {
      news_id: 51184,
      title: 'iPhone X Review: Innovative future with real black technology',
      source: 'Netease phone',
    },
    {
      news_id: 51183,
      title:
        'Traffic paradise: How to design streets for people and unmanned vehicles in the future?',
      source: 'Netease smart',
      link: 'http://netease.smart/traffic-paradise/1235',
    },
    {
      news_id: 51182,
      title:
        "Teslamask's American Business Relations: The government does not pay billions to build factories",
      source: 'AI Finance',
      members: ['Daniel', 'Mike', 'John'],
    },
  ],
})
</script>

<style scoped lang="scss"></style>
