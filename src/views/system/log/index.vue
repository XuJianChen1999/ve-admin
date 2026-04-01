<!--
 * @Author: Xujianchen
 * @Date: 2026-03-30 21:19:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-01 22:07:58
 * @Description: 日志管理
-->
<template>
  <div>
    <el-button type="primary" @click="handleSend">测试发送</el-button>
  </div>
</template>

<script setup lang="ts">
import { useSSE } from '@/hooks/useSSE'

const { connect } = useSSE({ url: '/ai/agent/handle/chat' })

const handleSend = async () => {
  const res = await connect({
      userId: 1,
      message: "如何学习数学",
      agentConversationId: "",
      xwConversationId: "2038606249804722177",
      stream: "1",
      conversationType: "1"
  })
  console.log("🚀 ~ handleSend ~ res:", res)
}
</script>

<style scoped lang="scss">
</style>