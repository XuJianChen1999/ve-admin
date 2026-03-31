<!--
 * @Author: Xujianchen
 * @Date: 2026-03-30 21:19:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-03-31 11:55:55
 * @Description: 日志管理
-->
<template>
  <div class="log-container">
    <el-button type="primary" @click="handleSend">测试发送--{{ isDone }}</el-button>

    <!-- 问答区域 -->
    <div class="qa-wrapper">
      <!-- 用户问题 - 右侧 -->
      <div class="ask-list">
        <div v-for="(item, index) in askList" :key="item.question + index" class="ask-item">
          {{ item.question }}
        </div>
      </div>

      <!-- AI消息 - 左下方 -->
      <div class="message-list">
        <div v-for="item in messageList" :key="item.id" class="message-item">
          <div class="message-main">{{ item.message }}</div>
          <div v-for="(proc, pIndex) in item.process" :key="pIndex" class="message-process">
            <span class="process-index">{{ pIndex + 1 }}.</span>
            <span class="process-message">{{ proc.message }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useSSE from '@/hooks/useSSE'

const { currentMessage, messageList, askList, isDone, connect } = useSSE({
  url: '/ai/agent/handle/chat',
})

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

<style scoped lang="scss">
.log-container {
  padding: 20px;
}

.qa-wrapper {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ask-list {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.ask-item {
  padding: 12px 16px;
  background: #e3f2fd;
  border-radius: 8px;
  max-width: 60%;
}

.message-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding-left: 20px;
}

.message-item {
  padding: 12px 16px;
  background: #f5f5f5;
  border-radius: 8px;
  max-width: 80%;
}

.message-main {
  font-weight: bold;
  margin-bottom: 8px;
}

.message-process {
  font-size: 12px;
  color: #666;
  padding: 4px 0;
  border-left: 2px solid #ddd;
  margin: 4px 0;
  padding-left: 8px;
}

.process-index {
  font-weight: bold;
  color: #1890ff;
  margin-right: 8px;
}

.process-message {
  color: #333;
}
</style>
