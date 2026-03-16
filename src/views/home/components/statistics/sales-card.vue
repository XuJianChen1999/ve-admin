<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">销售额度</span>
      <icon name="question-circle" svg />
    </div>
    <div class="statistics-total">123</div>
    <div class="statistics-trend">
      <div class="flex">
        <span>上月增长12%</span>
        <icon name="caret-top" color="red" />
      </div>
      <div class="flex" style="margin-left: 12px">
        <span>本月同比28%</span>
        <icon name="caret-bottom" color="#52c41a" />
      </div>
    </div>
    <el-divider />
    <span class="statistics-bottom">今日销售￥123</span>
  </el-card>
</template>
