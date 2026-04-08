<template>
  <div
    v-if="isShow"
    class="contextmenuContainer listBox"
    :style="{ left: pos.left + 'px', top: pos.top + 'px' }"
    :class="{ isDark: isDark }"
  >
    <template v-if="type === 'node'">
      <div
        class="item"
        @click="exec('INSERT_NODE', insertNodeBtnDisabled)"
        :class="{ disabled: insertNodeBtnDisabled }"
      >
        <span class="name">插入同级节点</span>
        <span class="desc">Enter</span>
      </div>
      <div class="item" @click="exec('INSERT_CHILD_NODE')" :class="{ disabled: isGeneralization }">
        <span class="name">插入子级节点</span>
        <span class="desc">Tab</span>
      </div>
      <div
        class="item"
        @click="exec('INSERT_PARENT_NODE')"
        :class="{ disabled: insertNodeBtnDisabled }"
      >
        <span class="name">插入父节点</span>
        <span class="desc">Shift + Tab</span>
      </div>
      <div
        class="item"
        @click="exec('ADD_GENERALIZATION')"
        :class="{ disabled: insertNodeBtnDisabled }"
      >
        <span class="name">添加摘要</span>
        <span class="desc">Ctrl + G</span>
      </div>
      <div class="item" @click="exec('UP_NODE')" :class="{ disabled: upNodeBtnDisabled }">
        <span class="name">上移节点</span>
        <span class="desc">Ctrl + ↑</span>
      </div>
      <div class="item" @click="exec('DOWN_NODE')" :class="{ disabled: downNodeBtnDisabled }">
        <span class="name">下移节点</span>
        <span class="desc">Ctrl + ↓</span>
      </div>
      <div class="item danger" @click="exec('REMOVE_NODE')">
        <span class="name">删除节点</span>
        <span class="desc">Delete</span>
      </div>
      <div class="item danger" @click="exec('REMOVE_CURRENT_NODE')">
        <span class="name">仅删除当前节点</span>
        <span class="desc">Shift + Backspace</span>
      </div>
      <div class="item" @click="exec('COPY_NODE')" :class="{ disabled: isGeneralization }">
        <span class="name">复制节点</span>
        <span class="desc">Ctrl + C</span>
      </div>
      <div class="item" @click="exec('CUT_NODE')" :class="{ disabled: isGeneralization }">
        <span class="name">剪切节点</span>
        <span class="desc">Ctrl + X</span>
      </div>
      <div class="item" @click="exec('PASTE_NODE')">
        <span class="name">粘贴节点</span>
        <span class="desc">Ctrl + V</span>
      </div>
      <div class="item" @click="exec('REMOVE_HYPERLINK')" v-if="hasHyperlink">
        <span class="name">移除超链接</span>
      </div>
      <div class="item" @click="exec('REMOVE_NOTE')" v-if="hasNote">
        <span class="name">移除备注</span>
      </div>
    </template>
    <template v-if="type === IconTypeMap.Svg">
      <div class="item" @click="exec('RETURN_CENTER')">
        <span class="name">回到根节点</span>
        <span class="desc">Ctrl + Enter</span>
      </div>
      <div class="item" @click="exec('EXPAND_ALL')">
        <span class="name">展开所有</span>
      </div>
      <div class="item" @click="exec('UNEXPAND_ALL')">
        <span class="name">收起所有</span>
      </div>
      <div class="item">
        <span class="name">展开到</span>
        <div class="subItems listBox" :class="{ isDark: isDark }">
          <div
            class="item"
            v-for="(item, index) in expandList"
            :key="item"
            @click="exec('UNEXPAND_TO_LEVEL', false, index + 1)"
          >
            {{ item }}
          </div>
        </div>
      </div>
      <div class="item" @click="exec('RESET_LAYOUT')">
        <span class="name">一键整理布局</span>
        <span class="desc">Ctrl + L</span>
      </div>
      <div class="item" @click="exec('FIT_CANVAS')">
        <span class="name">适应画布</span>
        <span class="desc">Ctrl + i</span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { isArray } from '@/utils/type'
import { useConfigStore } from '@/stores/modules/config'
import { IconTypeMap } from '@/constant'
import bus from '@/utils/bus'

const configStore = useConfigStore()

const mindMap = inject('mindMap') as any

const isDark = computed(() => configStore.isDark)
const isGeneralization = computed(() => node.value?.isGeneralization)
const hasHyperlink = computed(() => !!node.value?.getData('hyperlink'))
const hasNote = computed(() => !!node.value?.getData('note'))
const insertNodeBtnDisabled = computed(() => {
  const nodeValue = node.value
  return !nodeValue || nodeValue?.isRoot || nodeValue?.isGeneralization
})
const upNodeBtnDisabled = computed(() => {
  if (insertNodeBtnDisabled.value) {
    return true
  }

  const nodeValue = node.value
  const isFirst =
    nodeValue.parent.children.findIndex((item: any) => {
      return item === nodeValue
    }) === 0
  return isFirst
})
const downNodeBtnDisabled = computed(() => {
  if (insertNodeBtnDisabled.value) {
    return true
  }
  const nodeValue = node.value
  let children = nodeValue.parent.children
  let isLast =
    children.findIndex((item: any) => {
      return item === nodeValue
    }) ===
    children.length - 1
  return isLast
})

const node = ref<any>(null)
const isShow = ref<boolean>(false)
const isMousedown = ref<boolean>(false)
const type = ref<string>('')
const mouseDownX = ref<number>(0)
const mouseDownY = ref<number>(0)
const pos = ref({
  left: 0,
  top: 0,
})
const expandList = ['一级主题', '二级主题', '三级主题', '四级主题', '五级主题', '六级主题']

const show = (args: any) => {
  const [e, currentNode] = args as [MouseEvent, any]
  console.log('🚀🚀🚀 --- show --- e---', e)

  type.value = 'node'
  pos.value = {
    left: e.clientX + 10,
    top: e.clientY + 10,
  }
  isShow.value = true
  node.value = currentNode
}

const hide = () => {
  isShow.value = false
  pos.value = {
    left: 0,
    top: 0,
  }
  type.value = ''
}

const showCanvasContextMenu = (e: MouseEvent) => {
  type.value = IconTypeMap.Svg
  pos.value = {
    left: e.clientX + 10,
    top: e.clientY + 10,
  }
  isShow.value = true
}

// 鼠标按下
const onMousedown = (args: any) => {
  const e = isArray(args) ? args[0] : args
  if (!e || e.button !== 2) return

  mouseDownX.value = e.clientX
  mouseDownY.value = e.clientY
  isMousedown.value = true
}

// 鼠标松开
const onMouseup = (args: any) => {
  const e = isArray(args) ? args[0] : args
  if (!e || e.button !== 2) return

  if (!isMousedown.value) return
  isMousedown.value = false
  if (Math.abs(mouseDownX.value - e.clientX) > 3 || Math.abs(mouseDownY.value - e.clientY) > 3) {
    hide()
    return
  }
  showCanvasContextMenu(e)
}

// 执行右键命令
const exec = (key: string, disabled?: boolean, ...args: any[]) => {
  if (disabled) return

  const mindMapInstance = mindMap.value
  const nodeValue = node.value
  switch (key) {
    case 'COPY_NODE':
      mindMapInstance.renderer.copy()
      break
    case 'CUT_NODE':
      mindMapInstance.renderer.cut()
      break
    case 'PASTE_NODE':
      mindMapInstance.renderer.paste()
      break
    case 'RETURN_CENTER':
      mindMapInstance.renderer.setRootNodeCenter()
      break
    case 'FIT_CANVAS':
      mindMapInstance.view.fit()
      break
    case 'REMOVE_HYPERLINK':
      nodeValue.setHyperlink('', '')
      break
    case 'REMOVE_NOTE':
      nodeValue.setNote('')
      break
    default:
      bus.emit('execCommand', [key, ...args])
      break
  }
  hide()
}

onMounted(() => {
  bus.on('node_contextmenu', show)
  bus.on('node_click', hide)
  bus.on('draw_click', hide)
  bus.on('expand_btn_click', hide)
  bus.on('svg_mousedown', onMousedown)
  bus.on('mouseup', onMouseup)
})
onBeforeUnmount(() => {
  bus.off('node_contextmenu', show)
  bus.off('node_click', hide)
  bus.off('draw_click', hide)
  bus.off('expand_btn_click', hide)
  bus.off('svg_mousedown', onMousedown)
  bus.off('mouseup', onMouseup)
})

defineExpose({
  show,
  hide,
})
</script>

<style scoped lang="scss">
.listBox {
  width: 260px;
  background: #fff;
  box-shadow: 0 4px 12px 0 hsla(0, 0%, 69%, 0.5);
  border-radius: 4px;
  padding-top: 16px;
  padding-bottom: 16px;
  &.isDark {
    background: #363b3f;
  }
}

.contextmenuContainer {
  position: fixed;
  font-size: 14px;
  font-family:
    PingFangSC-Regular,
    PingFang SC;
  font-weight: 400;
  color: #1a1a1a;
  &.isDark {
    color: #fff;
    .item {
      &:hover {
        background: hsla(0, 0%, 100%, 0.05);
      }
    }
  }

  .item {
    position: relative;
    height: 28px;
    line-height: 28px;
    padding: 0 16px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;

    &.danger {
      color: #f56c6c;
    }

    &:hover {
      background: #f5f5f5;

      .subItems {
        visibility: visible;
      }
    }

    &.disabled {
      color: grey;
      cursor: not-allowed;
      pointer-events: none;

      &:hover {
        background: #fff;
      }
    }

    .name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .desc {
      color: #999;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .subItems {
      position: absolute;
      left: 100%;
      top: 0;
      visibility: hidden;
    }
  }
}
</style>
