<template>
  <div>
    <el-button type="primary" @click="handleSend">测试发送--{{ isDone }}</el-button>
    <div>{{ currentMessage?.message }}</div>
  </div>
</template>

<script setup lang="ts">
import useSSE from '@/hooks/useSSE'

const { currentMessage, isDone, connect } = useSSE({ url: '/ai/agent/handle/chat' })

const handleSend = async () => {
  await connect({
    userId: 1,
    message: '如何学习数学',
    agentConversationId: '',
    xwConversationId: '2038606249804722177',
    stream: '1',
    conversationType: '1',
  })
}
</script>

