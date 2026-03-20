<template>
  <el-card shadow="never" header="pdf预览" class="affix-container">
    当前第{{ currentPage }}页，共{{ pageNums.length }}页
    <el-scrollbar height="calc(100vh - 300px)">
      <div v-for="pageNum in pageNums" :key="pageNum" ref="pageRefs">
        <vue-pdf-embed v-if="pageVisibility[pageNum]" :source="doc" :page="pageNum" />
      </div>
    </el-scrollbar>
  </el-card>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const VuePdfEmbed = defineAsyncComponent(() => import('vue-pdf-embed'))

const doc = ref<any>(null)

onMounted(async () => {
  const { useVuePdfEmbed } = await import('vue-pdf-embed')
  const { doc: pdfDoc } = useVuePdfEmbed({
    source:
      'https://xiaoxian521.github.io/hyperlink/pdf/Cookie%E5%92%8CSession%E5%8C%BA%E5%88%AB%E7%94%A8%E6%B3%95.pdf',
  })
  doc.value = pdfDoc
})

const pageRefs = ref<HTMLDivElement[]>([])
const pageVisibility = ref<Record<number, boolean>>({})
const currentPage = ref<number>(0)
let observer: IntersectionObserver | null = null

const pageNums = computed(() =>
  doc.value ? [...Array(doc.value.numPages + 1).keys()].slice(1) : []
)

const resetPageIntersectionObserver = () => {
  observer?.disconnect()
  observer = new IntersectionObserver((entries) => {
    entries.forEach(
      (entry) => {
        if (entry.isIntersecting) {
          const index = pageRefs.value.indexOf(entry.target as HTMLDivElement)
          const pageNum = pageNums.value[index]
          if (!pageNum) return

          pageVisibility.value[pageNum!] = true
          const visiblePages = entries.filter((e) => e.isIntersecting)
          if (visiblePages.length > 0) {
            // 找到 entries 中占据视口位置最靠上的元素（即 top 值最小且在视口内）
            const topPage = visiblePages.reduce((prev, curr) => {
              return prev.boundingClientRect.top < curr.boundingClientRect.top ? prev : curr
            })

            const index = pageRefs.value.indexOf(topPage.target as HTMLDivElement)
            const detectedPage = pageNums.value[index]
            if (detectedPage) {
              currentPage.value = detectedPage
            }
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1.0] }
    )
  })
  pageRefs.value.forEach((element) => {
    observer?.observe(element)
  })
}

watch(pageNums, (newPageNums) => {
  pageVisibility.value = { [newPageNums[0]!]: true }
  nextTick(resetPageIntersectionObserver)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>
