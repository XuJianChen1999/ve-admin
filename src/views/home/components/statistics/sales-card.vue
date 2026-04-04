<!--
 * @Author: Xujianchen
 * @Date: 2026-03-19 05:46:11
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-04 09:59:33
 * @Description: 
-->
<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">销售额度</span>
      <icon name="question-circle" svg />
    </div>
    <div class="statistics-total">1538</div>
    <div class="statistics-trend">
      <div class="flex">
        <span>上月增长12%</span>
        <icon name="caret-top" color="red" />
      </div>
      <div class="flex" style="margin-left: 12px">
        <span>本月同比4.6%</span>
        <icon name="caret-bottom" color="#52c41a" />
      </div>
    </div>
    <el-divider />
    <span class="statistics-bottom">今日销售￥39.00</span>
  </el-card>
</template>
