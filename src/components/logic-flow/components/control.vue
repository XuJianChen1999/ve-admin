<!--
 * @Author: Xujianchen
 * @Date: 2026-03-03 11:05:42
 * @LastEditTime: 2026-03-04 15:25:56
 * @LastEditors: Xujianchen
 * @Description: 控制按钮
-->
<template>
  <div class="control">
    <slot>
      <div
        v-for="(item, index) in controlList"
        :key="index"
        :class="['icon-box', { disabled: item.disabled }]"
        @click="handleClick(item)"
      >
        <el-popover
          :title="item.key === 'getSnapshot' ? null : item.text"
          :content="null"
          :popper-style="{ 'min-width': 'fit-content', width: 'fit-content' }"
          :effect="effect"
          popper-class="control-popover"
          placement="left"
        >
          <template #reference>
            <icon :name="item.icon" :svg="item.svg" :size="item.size" :color="item.color" />
          </template>
          <div v-if="item.key === 'getSnapshot'" class="color-primary-segmented">
            <el-space>
              <el-segmented v-model="value" :options="options" class="color-primary-segmented" />
              <el-button type="primary" @click="handleDownload">下载</el-button>
            </el-space>
          </div>
        </el-popover>
      </div>
    </slot>
  </div>

  <graph-data-dialog ref="gdRef" />
</template>

<script setup lang="ts">
import type LogicFlow from '@logicflow/core'
import type { ControlItem } from '../types'
import { message } from '@/app/message'
import { useConfigStore } from '@/stores/modules/config'
import GraphDataDialog from './graph-data-dialog.vue'

const props = withDefaults(
  defineProps<{
    controls?: ControlItem[] | null
  }>(),
  {
    controls: null,
  }
)

const configStore = useConfigStore()

const lf = inject('lf') as LogicFlow

const effect = computed(() => configStore.popperEffect)

const controlList = ref<ControlItem[]>([])
const gdRef = ref<typeof GraphDataDialog>()
const value = ref('image')
const options = [
  { label: '图片', value: 'image' },
  { label: 'xml', value: 'xml' },
  { label: '获取base64', value: 'base64' },
]

onMounted(async () => {
  await nextTick()
  const { controls } = props
  if (controls && controls.length > 0) {
    controlList.value = controls
    return
  }

  const lfInstance = lf.value
  const { redos, undos } = lfInstance!.history
  controlList.value = [
    { icon: 'zoom-out', text: '缩小', key: 'zoom' },
    { icon: 'zoom-in', text: '放大', key: 'zoom' },
    { icon: 'fullscreen', text: '自适应', key: 'resetZoom' },
    {
      icon: 'prev',
      text: '撤销',
      color: 'var(--el-color-warning)',
      key: 'undo',
      disabled: undos.length === 0,
    },
    {
      icon: 'next',
      text: '恢复下一步',
      color: 'var(--el-color-warning)',
      key: 'redo',
      disabled: redos.length === 0,
    },
    { icon: 'download', text: '下载为图片', key: 'getSnapshot' },
    { icon: 'eye', text: '查看数据', key: 'showData' },
  ].map((item) => ({ ...item, svg: true, disabled: item.disabled ?? false }))

  lfInstance?.on(
    'history:change',
    ({ data: { undoAble, redoAble } }: { data: { undoAble: boolean; redoAble: boolean } }) => {
      controlList.value.forEach((item) => {
        if (item.key === 'undo') {
          item.disabled = !undoAble
        }
        if (item.key === 'redo') {
          item.disabled = !redoAble
        }
      })
    }
  )
})

const handleClick = (item: ControlItem) => {
  if (item.disabled || item.key === 'getSnapshot') return
  if (item.key === 'showData') {
    gdRef.value?.open()
    return
  }

  if (item.icon === 'zoom-in') {
    lf?.zoom(true)
    return
  }

  lf![item.key!]()
}

const handleDownload = async () => {
  if (!lf) return

  const type = value.value
  if (type === 'image') {
    lf.getSnapshot()
  } else if (type === 'xml') {
    const data = lf.getGraphData()
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(data as string)
    )
    element.setAttribute('download', 'graph.xml')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  } else if (type === 'base64') {
    const res = await lf.getSnapshotBase64()
    message.success('打开控制台查看数据', { lightMode: true })
    console.log(res)
  }
}

defineExpose({
  previewGraphData: () => gdRef.value?.open(),
  handleDownload,
})
</script>

<style lang="scss">
.control-popover {
  .el-popover__title {
    margin-bottom: 0 !important;
    font-size: 14px !important;
  }
}
</style>
<style scoped lang="scss">
:deep(.icon-box.disabled) {
  .svg-icon {
    cursor: not-allowed !important;
  }
}

:deep(.control-popover) {
  .el-popover__title {
    margin-bottom: 0 !important;
  }
}
</style>
