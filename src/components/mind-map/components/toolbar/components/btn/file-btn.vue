<template>
  <div :class="['toolbar-btns', 'file-btn-group', direction, { isDark }]">
    <div class="toolbar-btn" @click="createNewLocalFile">
      <icon name="folder-open" svg></icon>
      <span class="text">目录</span>
    </div>
    <div class="toolbar-btn" @click="createLocalFile(exampleData)">
      <icon name="file-add" svg></icon>
      <span class="text">新建</span>
    </div>
    <div class="toolbar-btn" @click="openLocalFile">
      <icon name="file-text" svg></icon>
      <span class="text">打开</span>
    </div>
    <div class="toolbar-btn" @click="saveLocalFile">
      <icon name="delivered-procedure" svg></icon>
      <span class="text">另存为</span>
    </div>
    <div class="toolbar-btn" @click="emits('showImport')">
      <icon name="import" svg></icon>
      <span class="text">导入</span>
    </div>
    <div class="toolbar-btn" @click="emits('showExport')">
      <icon name="upload" svg></icon>
      <span class="text">导出</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElLoading, ElNotification } from 'element-plus'
import { message } from '@/app/message'
import { exampleData, setData, getData } from '@/components/mind-map/utils/data'
import { useConfigStore } from '@/stores/modules/config'
import { useMindMapStore } from '@/stores/modules/mind-map'
import bus from '@/utils/bus'

const props = withDefaults(
  defineProps<{
    direction?: 'vertical' | 'horizontal'
  }>(),
  {
    direction: 'horizontal',
  }
)

const configStore = useConfigStore()
const mindMapStore = useMindMapStore()

const mindMap = inject('mindMap') as any

const isDark = computed(() => configStore.isDark)
const isHandleLocalFile = computed(() => mindMapStore.isHandleLocalFile)

const isFullDataFile = ref<boolean>(false)
let fileHandle: FileSystemFileHandle | null = null

// 读取本地文件
const readFile = async () => {
  const file = await fileHandle?.getFile()
  const fileReader = new FileReader()
  fileReader.onload = async () => {
    mindMapStore.setIsHandleLocalFile(true)
    setData(fileReader.result, mindMap.value)
    ElNotification.closeAll()
    ElNotification({
      title: '提示',
      message: `当前正在编辑你本机的【${file?.name}】文件`,
      duration: 0,
      showClose: true,
    })
  }
  fileReader.readAsText(file!)
}

const createNewLocalFile = async () => {
  await createLocalFile(exampleData)
}

// 另存为
const saveLocalFile = async () => {
  const data = getData()
  await createLocalFile(data)
}

// 打开本地文件
const openLocalFile = async () => {
  try {
    const [_fileHandle] = await (window as any).showOpenFilePicker({
      types: [
        {
          description: '',
          accept: {
            'application/json': ['.smm'],
          },
        },
      ],
      excludeAcceptAllOption: true,
      multiple: false,
    })
    if (!_fileHandle) {
      return
    }
    fileHandle = _fileHandle
    readFile()
  } catch (error: any) {
    console.log('error', error)
    if (error.toString().includes('aborted')) {
      return
    }
    message.warning('当前浏览器不支持该功能，或者当前页面非https协议', { lightMode: true })
  }
}

// 写入本地文件
const writeLocalFile = async (content: any) => {
  if (!fileHandle || !isHandleLocalFile.value) return
  if (!isFullDataFile.value) {
    content = content.root
  }

  const string = JSON.stringify(content)
  const writable = await fileHandle.createWritable()
  await writable.write(string)
  await writable.close()
}

// 创建本地文件
const createLocalFile = async (content: any) => {
  try {
    let _fileHandle = await (window as any).showSaveFilePicker({
      types: [
        {
          description: '',
          accept: { 'application/json': ['.smm'] },
        },
      ],
      suggestedName: '思维导图',
    })
    if (!_fileHandle) return

    const loading = ElLoading.service({
      lock: true,
      text: '正在创建文件',
      spinner: 'el-icon-loading',
      background: 'rgba(0, 0, 0, 0.7)',
    })
    fileHandle = _fileHandle
    mindMapStore.setIsHandleLocalFile(true)
    isFullDataFile.value = true
    await writeLocalFile(content)
    await readFile()
    loading.close()
  } catch (error: any) {
    console.log(error)
    if (error.toString().includes('aborted')) {
      return
    }
    message.warning('你的浏览器不支持该功能，或者当前页面非https协议', { lightMode: true })
  }
}

const emits = (event: string, ...args: any[]) => {
  bus.emit(event, args)
}
</script>

<style scoped lang="scss">
@use '../../../../styles/toolbar-btn.scss';

.file-btn-group {
  margin-left: 20px;
}
</style>
