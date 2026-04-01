<!--
 * @Author: Xujianchen
 * @Date: 2026-03-11 16:27:56
 * @LastEditTime: 2026-03-11 17:57:46
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-大纲
-->
<template>
  <sidebar-content :visible="isShow">
    <template #header>
      <div class="outline-header flex">
        <div>大纲</div>
        <div class="outline-header__action flex">
          <div class="icon-box" @click="handlePrint">
            <icon name="print" svg />
          </div>
          <div class="icon-box">
            <icon name="close" />
          </div>
        </div>
      </div>
    </template>
    <el-tree
      ref="treeRef"
      node-key="uid"
      draggable
      :data="data"
      :props="defaultProps"
      :highlight-current="true"
      :expand-on-click-node="false"
      :allow-drag="checkAllowDrag"
      default-expand-all
      @node-drop="onNodeDrop"
      @current-change="onCurrentChange"
      @mouseenter.native="isInTreArea = true"
      @mouseleave.native="isInTreArea = false"
    >
      <template #default="{ node, data }">
        <div class="customNode" :data-id="data.uid" @click="onClick(data)">
          <span
            class="nodeEdit"
            :contenteditable="!isReadonly"
            :key="randomKey"
            @keydown.stop="onNodeInputKeydown($event)"
            @keyup.stop
            @blur="onBlur($event, node)"
            @paste="($event) => handleInputPasteText($event)"
            v-html="node.label"
          ></span>
        </div>
      </template>
    </el-tree>
  </sidebar-content>
</template>

<script setup lang="ts">
import type { ElTree } from 'element-plus'
import {
  nodeRichTextToTextWithWrap,
  textToNodeRichTextWithWrap,
  htmlEscape,
  handleInputPasteText,
} from 'simple-mind-map/src/utils/index.js'
import { useMindMapStore } from '@/stores/modules/mind-map'
import { useMindMapTheme } from '@/components/mind-map/hooks/useMindMapTheme'
import { useSidebar } from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'
import bus from '@/utils/bus'
import Print from '@/utils/print'

const emits = defineEmits<{
  (e: 'scrollTo', offsetTop: number): void
}>()

const mindMap = inject('mindMap') as any

const mindMapStore = useMindMapStore()
const { isDark } = useMindMapTheme()
const { isShow } = useSidebar('outline')

const isReadonly = computed(() => mindMapStore.isReadonly)

const treeRef = ref<typeof ElTree>()
const data = ref<any[]>([])
const notHandleDataChange = ref<boolean>(false)
const isHandleNodeTreeRenderEnd = ref<boolean>(false)
const isInTreArea = ref<boolean>(false)
const isAfterCreateNewNode = ref<boolean>(false)
const currentData = ref<any>(null)
const beInsertNodeUid = ref<string>('')
const insertType = ref<string>('')
const defaultProps = { label: 'label' }
const randomKey = Math.random()

const handlePrint = () => {
  console.log(treeRef.value)
  Print(treeRef.value?.$el, {
    title: '大纲',
  })
}

// 拖拽node事件
const onNodeDrop = (data: any, target: any, position: string) => {
  notHandleDataChange.value = true
  const mindMapInstance = mindMap.value
  const node = mindMapInstance.renderer.findNodeByUid(data.data.uid)
  const targetNode = mindMapInstance.renderer.findNodeByUid(target.data.uid)
  if (!node || !targetNode) {
    return
  }
  switch (position) {
    case 'before':
      mindMapInstance.execCommand('INSERT_BEFORE', node, targetNode)
      break
    case 'after':
      mindMapInstance.execCommand('INSERT_AFTER', node, targetNode)
      break
    case 'inner':
      mindMapInstance.execCommand('MOVE_NODE_TO', node, targetNode)
      break
    default:
      break
  }
}

// 插入兄弟节点
// const insertNode = () => {
//   notHandleDataChange.value = true
//   isHandleNodeTreeRenderEnd.value = true
//   beInsertNodeUid.value = createUid()
//   mindMap.value.execCommand('INSERT_NODE', false, [], {
//     uid: beInsertNodeUid.value,
//   })
// }

// 插入下级节点
// const insertChildNode = () => {
//   notHandleDataChange.value = true
//   isHandleNodeTreeRenderEnd.value = true
//   beInsertNodeUid.value = createUid()
//   mindMap.value.execCommand('INSERT_CHILD_NODE', false, [], {
//     uid: beInsertNodeUid.value,
//   })
// }

// 节点输入区域按键事件
const onNodeInputKeydown = (e: KeyboardEvent) => {
  const target = e.target as HTMLElement
  if (e.keyCode === 13 && !e.shiftKey) {
    e.preventDefault()
    insertType.value = 'insertNode'
    target?.blur()
  }
  if (e.keyCode === 9) {
    e.preventDefault()
    insertType.value = 'insertChildNode'
    target?.blur()
  }
}

const onBlur = (e: FocusEvent, node: any) => {
  // 节点数据没有修改
  const target = e.target as HTMLElement
  if (node.data.textCache === target?.innerHTML) {
    // 如果存在未执行的插入新节点操作，那么直接执行
    if (insertType.value) {
      insertType.value = ''
    }
    return
  }
  // 否则插入新节点操作需要等待当前修改事件渲染完成后再执行
  const richText = node.data.data.richText
  const text = richText ? target.innerHTML : target.innerText
  const targetNode = mindMap.value.renderer.findNodeByUid(node.data.uid)
  if (!targetNode) return
  notHandleDataChange.value = true
  if (richText) {
    targetNode.setText(textToNodeRichTextWithWrap(text), true, true)
  } else {
    targetNode.setText(text)
  }
}

// 激活当前节点且移动当前节点到画布中间
const onClick = (data: any) => {
  notHandleDataChange.value = true
  const mindMapInstance = mindMap.value
  const targetNode = mindMapInstance.renderer.findNodeByUid(data.uid)
  if (targetNode && targetNode.nodeData.data.isActive) return

  mindMapInstance.execCommand('GO_TARGET_NODE', data.uid, () => {
    notHandleDataChange.value = false
  })
}

// 判断节点能否被拖拽
const checkAllowDrag = (node: any) => {
  return !node.data.root
}

// 当前选中的树节点变化事件
const onCurrentChange = (data: any) => {
  currentData.value = data
}

// 删除节点
const onKeyDown = (e: KeyboardEvent) => {
  if (!isInTreArea.value) return

  if ([46, 8].includes(e.keyCode) && currentData.value) {
    e.stopPropagation()
    const mindMapInstance = mindMap.value
    mindMapInstance.renderer.textEdit.hideEditTextBox()
    const node = mindMapInstance.renderer.findNodeByUid(currentData.value.uid)
    if (node && !node.isRoot) {
      notHandleDataChange.value = true
      treeRef.value?.remove(currentData.value)
      mindMapInstance.execCommand('REMOVE_NODE', [node])
    }
  }
}

// 刷新树数据
const refresh = () => {
  data.value = mindMap.value.getData()
  const walk = (root: any) => {
    let text = (
      root.data.richText ? nodeRichTextToTextWithWrap(root.data.text) : root.data.text
    ).replaceAll(/\n/g, '<br>')
    text = htmlEscape(text)
    root.textCache = text // 保存一份修改前的数据，用于对比是否修改了
    root.label = text
    root.uid = root.data.uid
    if (root.children && root.children.length > 0) {
      root.children.forEach((item: any) => {
        walk(item)
      })
    }
  }
  walk(data.value)
  data.value = [data.value]
}

const handleDataChange = () => {
  // 在大纲里操作节点时不要响应该事件，否则会重新刷新树
  if (notHandleDataChange.value) {
    notHandleDataChange.value = false
    return
  }
  if (isAfterCreateNewNode.value) {
    isAfterCreateNewNode.value = false
    return
  }
}

// 插入了新节点之后
const afterCreateNewNode = () => {
  // 如果是新插入节点，那么需要手动高亮该节点、定位该节点及聚焦
  let id = beInsertNodeUid.value
  if (id && treeRef.value) {
    try {
      isAfterCreateNewNode.value = true
      // 高亮树节点
      treeRef.value.setCurrentKey(id)
      let node = treeRef.value.getNode(id)
      onCurrentChange(node.data)
      // 定位该节点
      onClick(node.data)
      // 聚焦该树节点的编辑框
      const el: HTMLElement = document.querySelector(`.customNode[data-id="${id}"] .nodeEdit`)!
      if (el) {
        const selection = window.getSelection()
        const range = document.createRange()
        range.selectNodeContents(el)
        selection?.removeAllRanges()
        selection?.addRange(range)
        emits('scrollTo', el.offsetTop)
      }
    } catch (error) {
      console.log(error)
    }
  }
  beInsertNodeUid.value = ''
}

const handleNodeTreeRenderEnd2 = async () => {
  // 当前存在未完成的节点插入操作
  if (insertType.value) {
    insertType.value = ''
    return
  }
  // 插入了新节点后需要做一些操作
  if (isHandleNodeTreeRenderEnd.value) {
    isHandleNodeTreeRenderEnd.value = false
    refresh()
    await nextTick()
    afterCreateNewNode()
  }
}

const handleHideTextEdit = () => {
  if (notHandleDataChange.value) {
    notHandleDataChange.value = false
    refresh()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  refresh()
  bus.on('data_change', handleDataChange)
  bus.on('node_tree_render_end', handleNodeTreeRenderEnd2)
  bus.on('hide_text_edit', handleHideTextEdit)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
  bus.off('data_change', handleDataChange)
  bus.off('node_tree_render_end', handleNodeTreeRenderEnd2)
  bus.off('hide_text_edit', handleHideTextEdit)
})
</script>

<style>
@media print {
  .el-tree-node__expand-icon {
    display: none !important;
  }
}
</style>
<style scoped lang="scss">
:deep(.sidebar-content__body) {
  padding: 10px;
}
.outline {
  &-header {
    position: relative;
    width: 100%;
    height: 44px;
    justify-content: center;
    &__action {
      position: absolute;
      right: 8px;
    }
  }
}
.customNode {
  width: 100%;
  color: var(--el-text-color-primary);
  font-weight: bold;
  font-size: 18px;
}
.nodeEdit {
  outline: none;
  white-space: normal;
}
</style>
