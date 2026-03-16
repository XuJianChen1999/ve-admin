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
