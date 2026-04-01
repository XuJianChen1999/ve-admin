<template>
  <div class="markdown-body" :key="id" :class="{ 'blinking-cursor': isCursor }">
    <template v-if="renderHtml">
      <div v-html="content"></div>
    </template>

    <template v-else>
      <pre class="raw-text">{{ content }}</pre>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { HtmlProps } from '@/components/markdown/types/html'

withDefaults(defineProps<HtmlProps>(), {
  isCursor: false,
  renderHtml: true,
})
</script>
