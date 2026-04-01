<!--
 * @Author: Xujianchen
 * @Date: 2026-01-27 16:46:42
 * @LastEditTime: 2026-02-02 18:07:55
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
    <slide-verify v-model:is-passing="isPassing" @success="emits('submit')" />
  </div>
</template>

<script setup lang="ts">
import { useConfigStore } from '@/stores/modules/config'
import Qrcode from '@/components/qrcode/index.vue'
import SlideVerify from '@/components/slide-verify/slide/index.vue'

const emits = defineEmits<{
  (e: 'submit'): void
}>()

const configStore = useConfigStore()

const config = computed(() => configStore.config)

const qrcodeValue = ref<string>(`${new Date().getTime()}`)
const isPassing = ref<boolean>(false)
</script>

<style scoped lang="scss">
.login-wechat {
  flex-direction: column;
  justify-content: center;
  padding-bottom: 20px;
  .el-space {
    margin: 14px 0;
    cursor: pointer;
  }
}
</style>
