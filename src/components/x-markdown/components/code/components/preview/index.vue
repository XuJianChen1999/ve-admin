<template>
  <Modal v-model="modalVisible" title="代码预览" size="50%">
    <template #header>
      <div class="preview-header flex">
        <el-segmented
          v-model="activeTab"
          :options="[
            { label: '代码', value: 'code' },
            { label: '预览', value: 'preview' },
          ]"
        />
        <div class="icon-box" @click="close">
          <icon name="close" />
        </div>
      </div>
    </template>
    <div
      v-if="activeTab === 'code'"
      v-html="highlightCode({ code: children, lang: props.lang })"
      class="preview-content"
    ></div>
    <template v-else>
      <iframe
        ref="iframeRef"
        sandbox="allow-scripts"
        style="border: 0; width: 100%; height: 79.5vh"
      />
      <div v-if="!enablePreview" class="preview-error flex">
        <icon name="500" svg size="180" />
        <span>传入的代码是纯脚本或逻辑代码，无法实际预览</span>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import type { CodeProps } from '@/components/x-markdown/interface/code'
import { highlightCode } from '@/components/x-markdown/helper/highlight'
import { useDebounceFn } from '@vueuse/core'
import { useModal } from '@/hooks/useModal'
import DOMPurify from 'dompurify'


const props = withDefaults(defineProps<CodeProps>(), {
  children: '',
  lang: 'text',
})

const iframeRef = useTemplateRef<HTMLIFrameElement>('iframeRef')
const { Modal, modalVisible, open, close } = useModal('drawer')

const activeTab = ref<string>('preview')
const isLoading = ref<boolean>(false)
const enablePreview = ref<boolean>(false)

watch([() => props.children, () => activeTab.value, modalVisible], async ([_val, tab, visible]) => {
  if (tab === 'preview' && visible) {
    await nextTick()
    renderIframe()
  }
})

const renderIframe = useDebounceFn(async () => {
  doRenderIframe()
}, 300)

const doRenderIframe = async () => {
  const iframe = iframeRef.value
  if (!iframe) return

  const rawHtml = props.children || ''
  if (!rawHtml.trim()) {
    enablePreview.value = false
    throw new Error('预览内容为空，无法进行预览')
  }

  isLoading.value = true
  let sanitizedHtml = rawHtml
  // 安全模式过滤
  sanitizedHtml = DOMPurify.sanitize(rawHtml, {
    WHOLE_DOCUMENT: true,
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['onerror', 'onclick', 'onload', 'style'],
  })

  // 判断 DOMPurify 过滤后是否还有有效内容
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = sanitizedHtml
  console.log('🚀🚀🚀 --- doRenderIframe --- sanitizedHtml---', sanitizedHtml)

  const meaningfulContent = tempDiv.textContent?.trim() || ''
  if (!meaningfulContent) {
    enablePreview.value = false
    throw new Error('预览内容被安全策略过滤，无法进行预览')
  }

  // 判断是否有可渲染的 HTML 标签，例如纯js补预览
  console.log(isRealHTML(sanitizedHtml))
  if (!isRealHTML(sanitizedHtml)) {
    enablePreview.value = false
    throw new Error('预览内容仅包含纯文本或无有效 HTML 结构，无法预览')
  }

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
  enablePreview.value = true
  const onLoad = () => {
    setTimeout(() => {
      isLoading.value = false
    }, 300)
    iframe.removeEventListener('load', onLoad)
  }
  iframe.addEventListener('load', onLoad)
}

const isRealHTML = (str: string): boolean => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(str, 'text/html')

  return Array.from(doc.body.childNodes).some((node) => node.nodeType === 1)
}

defineExpose<{
  open: () => void
  close: () => void
}>({
  open,
  close,
})
</script>

<style scoped lang="scss">
.preview {
  position: relative;
  &-header {
    width: 100%;
    justify-content: space-between;
  }
  &-content {
    height: 80vh;
    overflow-y: scroll;
  }
  &-error {
    position: absolute;
    flex-direction: column;
    justify-content: center;
    top: 10vh;
    z-index: 19;
    width: 100%;
    height: 80vh;
    font-size: 14px;
    color: var(--el-color-warning);
    span {
      margin-top: 30px;
    }
  }
}
</style>
