<template>
  <div class="home">
    <statistics />
    <data-chart />
  </div>
</template>

<script setup lang="ts">
import Statistics from './components/statistics/index.vue'
import DataChart from './components/data-chart/index.vue'
</script>

<style scoped lang="scss">
:deep(.el-statistic__number) {
      font-size: 26px;
      font-weight: 600;
    }

.home {
  .img-box {
    width: 100%;
    margin: 20px auto;
    flex-direction: column;
    justify-content: center;
    img {
      width: 200px;
      height: 200px;
    }
  }
}
</style>
