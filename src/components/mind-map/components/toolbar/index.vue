<template>
  <div class="toolbar-container">
    <div ref="toolbarRef" class="toolbar-btn-container">
      <toolbar-node-btn :list="horizontalList"></toolbar-node-btn>
      <toolbar-file-btn></toolbar-file-btn>
    </div>
  </div>
  <image-dialog />
  <link-dialog />
  <note-dialog />
  <tag-dialog />
  <icon-dialog />
</template>

<script setup lang="ts">
import { useThrottleFn } from '@vueuse/core'
import ToolbarNodeBtn from './components/btn/node-btn.vue'
import ToolbarFileBtn from './components/btn/file-btn.vue'
import ImageDialog from './components/dialog/image-dialog.vue'
import LinkDialog from './components/dialog/link-dialog.vue'
import NoteDialog from './components/dialog/note-dialog.vue'
import TagDialog from './components/dialog/tag-dialog.vue'
import IconDialog from './components/dialog/icon-dialog.vue'

const toolbarRef = useTemplateRef<HTMLElement>('toolbarRef')

const horizontalList = ref<string[]>([])
const verticalList = ref<string[]>([])
const showMoreBtn = ref<boolean>(false)
// const popoverShow = ref<boolean>(false)

const getHorizontalList = () => {
  const windowWidth = window.innerWidth - 40

  const list = [
    'back',
    'forward',
    'painter',
    'siblingNode',
    'childNode',
    'deleteNode',
    'image',
    'icon',
    'link',
    'note',
    'tag',
    'summary',
    'associativeLine',
    'formula',
  ]
  const all = [...list]
  let index = 1

  const done = () => {
    verticalList.value = all.slice(index)
    showMoreBtn.value = verticalList.value.length > 0
  }

  const loopCheck = async () => {
    if (index > all.length) return done()
    horizontalList.value = all.slice(0, index)
    await nextTick()
    const width = toolbarRef.value?.getBoundingClientRect().width || 0
    if (width < windowWidth) {
      index++
      loopCheck()
    } else if (index > 0 && width > windowWidth) {
      index--
      horizontalList.value = all.slice(0, index)
      done()
    }
  }

  loopCheck()
}

const horizontalListThreshold = useThrottleFn(getHorizontalList, 300)

onMounted(() => {
  getHorizontalList()
  window.addEventListener('resize', horizontalListThreshold)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', horizontalListThreshold)
})
</script>

<style scoped lang="scss">
.toolbar {
  &-container {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
  }
  &-btn-container {
    display: flex;
  }
}
</style>
