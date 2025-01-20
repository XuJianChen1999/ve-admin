<template>
  <Wrapper>
    <p>路由传参：刷新不丢失数据</p>
    <el-alert :title="JSON.stringify(info)" type="success" />
  </Wrapper>
</template>

<script setup>
const info = computed(() =>
  JSON.parse(decodeURIComponent(useRoute().query.item)),
)
</script>
