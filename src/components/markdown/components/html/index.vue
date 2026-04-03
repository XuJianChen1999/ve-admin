<template>
  <div class="markdown-body" :key="id" :class="{ 'blinking-cursor': isCursor }">
    <template v-if="renderHtml">
      <div ref="contentRef"></div>
    </template>

    <template v-else>
      <pre class="raw-text">{{ content }}</pre>
    </template>
  </div>
</template>

<script setup lang="ts">
import { watch, ref, onMounted } from 'vue'
import type { HtmlProps } from '@/components/markdown/types/html'

const props = withDefaults(defineProps<HtmlProps>(), {
  isCursor: false,
  renderHtml: true,
})

const contentRef = ref<HTMLElement>()

// 直接操作DOM更新内容，避免Vue响应式重渲染
const updateContent = () => {
  if (contentRef.value && props.content !== undefined) {
    contentRef.value.innerHTML = props.content
  }
}

onMounted(updateContent)
watch(() => props.content, updateContent)
</script>
