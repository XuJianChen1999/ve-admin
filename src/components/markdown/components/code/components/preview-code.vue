<template>
  <drawer v-model="modelValue" title="代码预览" width="50%">
    <template #header>
      <div class="preview-header flex">
        <el-segmented
          v-model="activeTab"
          :options="[
            { label: '代码', value: 'code' },
            { label: '预览', value: 'preview' },
          ]"
        />
        <div class="icon-box" @click="modelValue = false">
          <icon name="close" svg />
        </div>
      </div>
    </template>
    <div v-if="activeTab === 'code'" v-html="html" class="preview-content"></div>
    <iframe
      v-else
      ref="iframeRef"
      sandbox="allow-scripts"
      style="border: 0; width: 100%; height: 79.5vh"
    />
  </drawer>
</template>

<script setup lang="ts">
import type { BaseMarkdownProps } from '@/components/markdown/types'
import { useDebounceFn } from '@vueuse/core'
import { useConfigStore } from '@/stores/modules/config'
import { useShiki } from '@/components/markdown/hooks/useShiki'

const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<BaseMarkdownProps>(), {
  content: '',
  lang: 'text',
})

const configStore = useConfigStore()
const { html, highlight } = useShiki()

const isDark = computed(() => configStore.isDark)

const activeTab = ref<string>('preview')
const iframeRef = ref<HTMLIFrameElement>()
const isLoading = ref<boolean>(false)

watch(
  [() => props.content, activeTab],
  async ([val, tab]) => {
    if (tab === 'preview') {
      await nextTick()
      renderIframe()
    } else {
      highlight({
        content: val,
        lang: props.lang,
        darkKey: props.darkKey,
        lightKey: props.lightKey,
        isDark: isDark.value,
      })
    }
  },
  { immediate: true }
)

const renderIframe = useDebounceFn(() => {
  doRenderIframe()
}, 300)

const doRenderIframe = async () => {
  const iframe = iframeRef.value
  if (!iframe) return

  isLoading.value = true
  const { default: DOMPurify } = await import('dompurify')
  const rawHtml = props.content || ''
  let sanitizedHtml = rawHtml

  // 安全模式过滤
  sanitizedHtml = DOMPurify.sanitize(rawHtml, {
    WHOLE_DOCUMENT: true,
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['onerror', 'onclick', 'onload', 'style'],
  })

  // 检查 <head> 中是否有 UTF-8 charset
  let finalHtml = sanitizedHtml
  const hasHead = /<head[^>]*>/i.test(sanitizedHtml)
  const hasUtf8Meta = /<head[^>]*>[\s\S]*?<meta\s[^>]*charset=["']?utf-8["']?/i.test(sanitizedHtml)

  if (hasHead) {
    if (!hasUtf8Meta) {
      finalHtml = sanitizedHtml.replace(/<head[^>]*>/i, (match) => `${match}<meta charset="UTF-8">`)
    }
  } else {
    // 没有 <head>，插入 <head><meta charset="UTF-8"></head> 到 <html> 或最前
    if (/<html[^>]*>/i.test(sanitizedHtml)) {
      finalHtml = sanitizedHtml.replace(
        /<html[^>]*>/i,
        (match) => `${match}<head><meta charset="UTF-8"></head>`
      )
    } else {
      // 甚至没有 <html>，包一层完整结构
      finalHtml = `
        <!DOCTYPE html>
        <html>
          <head><meta charset="UTF-8"></head>
          <body>${sanitizedHtml}</body>
        </html>
      `
    }
  }

  const blob = new Blob([finalHtml], { type: 'text/html' })
  if (iframe.src && iframe.src.startsWith('blob:')) {
    URL.revokeObjectURL(iframe.src)
  }

  iframe.src = URL.createObjectURL(blob)
  const onLoad = () => {
    setTimeout(() => {
      isLoading.value = false
    }, 300)
    iframe.removeEventListener('load', onLoad)
  }
  iframe.addEventListener('load', onLoad)
}

</script>

<style scoped lang="scss">
.preview {
  &-header {
    width: 100%;
    justify-content: space-between;
  }
  &-content {
    height: 80vh;
    overflow-y: scroll;
  }
}
</style>
