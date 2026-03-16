<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">商品总进度</span>
      <el-tag type="success" effect="light" size="small">年</el-tag>
    </div>
    <div class="statistics-total">123</div>
    <el-progress :percentage="50" :show-text="false" />
    <el-divider />
    <span class="statistics-bottom">今日销售￥123</span>
  </el-card>
</template>

<style scoped>
:deep(.el-progress) {
  height: 36px;
}
:deep(.el-progress-bar__inner) {
  background: linear-gradient(to right, rgb(82, 196, 26), rgb(19, 194, 194) 68%);
}
</style>
