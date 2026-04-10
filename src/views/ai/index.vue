<template>
  <div class="ai-container">
    <el-button type="primary" @click="handleSend">测试发送--{{ isDone }}</el-button>
    <el-button type="primary" @click="redo"
      >开始流式输出--{{ isStreaming && index < text.length }}</el-button
    >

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
          <!-- <div class="message-main">{{ item.message.message }}</div> -->
          <markdown v-if="item.message.message" :content="item.message.message" />
          <div v-for="(proc, pIndex) in item.process" :key="pIndex" class="message-process">
            <span class="process-index">{{ pIndex + 1 }}.</span>
            <span class="process-message">{{ proc.message }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Markdown区域 -->
    <Markdown
      :content="text.slice(0, index)"
      :streaming="{
        enableAnimation: true,
        hasNextChunk: isStreaming && index < text.length,
        tail: { content: '▋' },
      }"
    />
  </div>
</template>

<script setup lang="ts">
import useSSE from '@/hooks/useSSE'
import Markdown from '@/components/x-markdown/index.vue'

const { messageList, askList, isDone, connect } = useSSE({
  url: '/ai/agent/handle/chat',
})

const text = ref(`
### 行内代码

用 \`VE Admin\` 表示 行内块代码用 \`\` 语句

### 代码块

\`\`\`javascript
const word = "hello word";

console.log(word);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 100) {
        ctx.beginPath();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
\`\`\`

### 行内公式
$e^{i\\pi} + 1 = 0$

### 块级公式
$$
F(\\omega) = \\int_{-\\infty}^{\\infty} f(t) e^{-i\\omega t} dt
$$

### mermaid 饼状图

\`\`\`mermaid
pie
    "传媒及文化相关" : 35
    "广告与市场营销" : 8
    "游戏开发" : 15
    "影视动画与特效" : 12
    "互联网产品设计" : 10
    "VR/AR开发" : 5
    "其他" : 15
\`\`\`
`)
const index = ref(text.value.length)
const isStreaming = ref(false)
const timer = ref<ReturnType<typeof setTimeout> | null>(null)

const handleSend = async () => {
  // clearAllTypewriters()
  await connect({
    userId: 1,
    message: '如何学习数学',
    agentConversationId: '',
    xwConversationId: '2038606249804722177',
    stream: '1',
    conversationType: '1',
  })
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

<style scoped lang="scss">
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
  margin-bottom: 8px;

  :deep(h1) {
    font-size: 20px;
    font-weight: bold;
    margin: 12px 0 8px;
  }

  :deep(h2) {
    font-size: 18px;
    font-weight: bold;
    margin: 10px 0 6px;
  }

  :deep(h3) {
    font-size: 16px;
    font-weight: bold;
    margin: 8px 0 4px;
  }

  :deep(p) {
    margin: 6px 0;
    line-height: 1.6;
  }

  :deep(ul),
  :deep(ol) {
    margin: 8px 0;
    padding-left: 20px;

    li {
      margin: 4px 0;
    }
  }

  :deep(code) {
    background: #f0f0f0;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Consolas', monospace;
    font-size: 13px;
  }

  :deep(pre) {
    background: #1e1e1e;
    color: #d4d4d4;
    padding: 12px;
    border-radius: 6px;
    overflow-x: auto;
    margin: 8px 0;

    code {
      background: none;
      padding: 0;
      color: inherit;
    }
  }

  :deep(a) {
    color: #1890ff;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  :deep(strong) {
    font-weight: bold;
  }

  :deep(em) {
    font-style: italic;
  }

  :deep(del) {
    text-decoration: line-through;
    color: #999;
  }

  :deep(blockquote) {
    border-left: 3px solid #ddd;
    margin: 8px 0;
    padding-left: 12px;
    color: #666;
  }

  :deep(hr) {
    border: none;
    border-top: 1px solid #ddd;
    margin: 12px 0;
  }

  :deep(table) {
    border-collapse: collapse;
    margin: 8px 0;

    th,
    td {
      border: 1px solid #ddd;
      padding: 6px 12px;
    }

    th {
      background: #f5f5f5;
      font-weight: bold;
    }
  }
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
