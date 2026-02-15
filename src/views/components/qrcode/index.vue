<template>
  <el-row :gutter="30">
    <el-col :lg="6">
      <el-card shadow="never" header="常用">
        <QRcode value="这是常用的二维码" :logo-src="''" />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="带Logo，在线链接">
        <QRcode
          value="logo"
          logo-src="https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg"
        />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="自定义颜色">
        <QRcode
          value="custom color and size"
          dark-color="#f25"
          light-color="#2f54eb"
          logo-src="''"
        />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="动态">
        <QRcode v-model="value" :logo-src="''" :size="80" />
        <el-input v-model="value" placeholder="请输入" />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="带logo，svg的">
        <QRcode value="custom color and size" :logo-src="VueSvg" />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="无边框">
        <QRcode value="custom color and size" logo-src="''" :is-border="false" />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="点击可下载">
        <QRcode value="custom color and size" logo-src="''" click-download />
      </el-card>
    </el-col>
    <el-col :lg="6">
      <el-card shadow="never" header="调整margin">
        <QRcode value="custom color and size" logo-src="''" :margin="8" />
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import QRcode from '@/components/qrcode/index.vue'
import VueSvg from '@/assets/svg/vue.svg'

const value = ref('动态二维码')
</script>

<style scoped lang="scss">
.el-col {
  margin-bottom: 30px;
}
</style>
