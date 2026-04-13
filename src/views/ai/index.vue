<!--
 * @Author: Xujianchen
 * @Date: 2026-03-30 21:19:12
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-13 20:15:17
 * @Description: 日志管理
-->
<template>
  <div class="log-container">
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
    />
  </div>
</template>

<script setup lang="ts">
import { h } from 'vue'
import { ElButton } from 'element-plus'
import { useSSE } from '@/hooks/useSSE'
import Markdown from '@/components/x-markdown/index.vue'

const { messageList, askList, isDone, connect } = useSSE({
  url: '/ai/agent/handle/chat',
})

const text = ref(`
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

**这是粗体文本**  
__这也是粗体文本__

*这是斜体文本*  
_这也是斜体文本_

***这是粗斜体文本***

~~这是带删除线的文本~~

- 无序列表项1
- 无序列表项2
  - 子列表项2.1
  - 子列表项2.2

1. 有序列表项1
2. 有序列表项2
  1. 子列表项2.1
  2. 子列表项2.2

[Element-Plus-X](https://element-plus-x.com "Element-Plus-X")

![示例图片](https://element-plus-x.com/logo.png "一张示例图")

>这是一段引用文本
>
>> 这是嵌套的引用文本

\`\`\`html
<div class="product-card">
  <div class="badge">新品</div>
  <img src="https://picsum.photos/300/200?product" alt="产品图片">

  <div class="content">
    <h3>无线蓝牙耳机 Pro</h3>
    <p class="description">主动降噪技术，30小时续航，IPX5防水等级</p>

    <div class="rating">
      <span>★★★★☆</span>
      <span class="reviews">(124条评价)</span>
    </div>

    <div class="price-container">
      <span class="price">¥499</span>
      <span class="original-price">¥699</span>
      <span class="discount">7折</span>
    </div>

    <div class="actions">
      <button class="cart-btn" onclick="addToCart(this)">加入购物车</button>
      <button class="fav-btn">❤️</button>
    </div>

    <div class="meta">
      <span>✓ 次日达</span>
      <span>✓ 7天无理由</span>
    </div>
  </div>
</div>

<script>
  function addToCart(button) {
    // 防止重复点击
    if (button.disabled) return;
    
    // 禁用按钮
    button.disabled = true;
    button.innerHTML = '加入中...';
    
    // 模拟添加到购物车的API请求
    setTimeout(() => {
      // 显示成功消息
      button.innerHTML = '✓ 已加入';
      button.classList.add('success');
      
      // 3秒后恢复按钮状态
      setTimeout(() => {
        button.innerHTML = '加入购物车';
        button.disabled = false;
        button.classList.remove('success');
      }, 3000);
    }, 800);
  };
<script>

<style>
  .product-card {
  width: 280px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  background: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #ff6b6b;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 12px;
  z-index: 2;
}

img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
}

.content {
  padding: 16px;
}

h3 {
  margin: 8px 0;
  font-size: 18px;
  color: #333;
}

.description {
  color: #666;
  font-size: 14px;
  margin: 8px 0 12px;
  line-height: 1.4;
}

.rating {
  display: flex;
  align-items: center;
  margin: 10px 0;
  color: #ffb300;
}

.reviews {
  font-size: 13px;
  color: #888;
  margin-left: 8px;
}

.price-container {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
}

.price {
  font-size: 22px;
  font-weight: bold;
  color: #ff4757;
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

.discount {
  background: #fff200;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}

.actions {
  display: flex;
  gap: 8px;
  margin: 16px 0 12px;
}

.cart-btn {
  flex: 1;
  background: #5352ed;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.cart-btn:hover {
  background: #3742fa;
}

.cart-btn.disabled {
  background: #a4b0be;
  cursor: not-allowed;
}

.cart-btn.success {
  background: #2ed573;
}

.fav-btn {
  width: 42px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.2s;
}

.fav-btn:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}

.meta {
  display: flex;
  gap: 15px;
  font-size: 13px;
  color: #2ed573;
  margin-top: 8px;
}
</style>
\`\`\`

---

| 姓名 | 年龄 | 职业 |
| ---- | ---- | ---- |
| 张三 | 25   | 工程师 |
| 李四 | 30   | 设计师 |
### 行内代码

用 \`ElmentPlusX\` 表示 行内块代码用 \`\` 语句

### 代码块

\`\`\`javascript
const code = "Element-Plus";

console.log('hello world');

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
