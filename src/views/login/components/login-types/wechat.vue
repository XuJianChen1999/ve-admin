<!--
 * @Author: Xujianchen
 * @Date: 2026-01-27 16:46:42
 * @LastEditTime: 2026-01-27 17:17:07
 * @LastEditors: Xujianchen
 * @Description: 微信扫码登录
-->
<template>
  <div class="login-wechat flex">
    <qrcode v-model="qrcodeValue" :size="180" />
    <el-space @click="qrcodeValue = `${new Date().getTime()}`">
      <icon name="RefreshRight" :color="config.primaryColor" />
      <el-text type="primary">刷新二维码</el-text>
    </el-space>
  </div>
</template>

<script setup lang="ts">
import Qrcode from '@/components/qrcode/index.vue'
import useConfigStore from '@/stores/modules/config'

const configStore = useConfigStore()

const config = computed(() => configStore.config)

const qrcodeValue = ref<string>(`${new Date().getTime()}`)
</script>

<style scoped lang="scss">
.login-wechat {
  flex-direction: column;
  justify-content: center;
  .el-space {
    margin-top: 14px;
    cursor: pointer;
  }
}
</style>
