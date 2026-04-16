<!--
 * @Author: Xujianchen
 * @Date: 2026-03-30 21:19:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-16 10:31:38
 * @Description: AI
-->
<template>
  <div class="log-container">
    <el-button type="primary" @click="handleSend">测试发送--{{ isDone }}</el-button>
    <el-button type="primary" @click="redo"
      >开始流式输出--{{ isStreaming && index < text.length }}</el-button
    >
    <Markdown
      ref="markdownRef"
      style="margin-top: 20px"
      :content="text.slice(0, index)"
      :streaming="{
        enableAnimation: true,
        hasNextChunk: isStreaming && index < text.length,
      }"
      :code-render="{
        control: (props: Record<string, unknown>) => {
          return h(
            ElButton,
            { type: 'primary' },
            {
              default: () => `这是自定义的，语言是--${props.lang}`,
            }
          )
        },
      }"
      @expand="handleEmit"
      @copy="handleEmit"
      @code-preview="handleEmit"
    />
  </div>
</template>

<script setup lang="ts">
import { h } from 'vue'
import { ElButton } from 'element-plus'
import { useSSE } from '@/hooks/useSSE'
import { md1 } from './example'
import Markdown from '@/components/x-markdown/index.vue'

const { messageList, askList, isDone, connect } = useSSE({
  url: '/ai/agent/handle/chat',
})

const markdownRef = ref<typeof Markdown>()
const text = ref(md1)
const index = ref(text.value.length)
const isStreaming = ref(false)
const timer = ref<ReturnType<typeof setTimeout> | null>(null)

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

const handleEmit = (val: any) => {
  console.log('ai/index.handleEmit', val)
  console.log(markdownRef.value)
}

const startStream = () => {
  isStreaming.value = true
  timer.value = setInterval(() => {
    index.value = Math.min(text.value.length, index.value + 6)
    if (index.value >= text.value.length) {
      isStreaming.value = false
      index.value = text.value.length
      clearInterval(timer.value!)
      timer.value = null
      return
    }
  }, 100)
}

const redo = () => {
  index.value = 0
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
  }
  startStream()
}
</script>
