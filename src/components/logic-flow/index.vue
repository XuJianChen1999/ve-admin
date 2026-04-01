<!--
 * @Author: Xujianchen
 * @Date: 2026-03-03 09:02:41
 * @LastEditTime: 2026-04-01 21:57:46
 * @LastEditors: Xujianchen
 * @Description: 流程图
-->
<template>
  <div class="lf-wrapper">
    <!-- 节点面板 -->
    <div class="lf-node-panel">
      <slot name="nodePanel" :lf="lf">
        <node-panel v-if="lf" :nodes="nodes" />
      </slot>
    </div>
    <!-- 工具栏 -->
    <div class="lf-toolbar">
      <slot name="toolbar" :lf="lf">
        <control v-if="lf" :controls="controls" />
      </slot>
    </div>
    <div ref="containerEl" class="lf-container"></div>
    <!-- 右键菜单 -->
    <div v-if="lf" ref="menuEl" class="lf-context-menu" :style="menuStyle">
      <slot name="contextMenu" :lf="lf">
        <context-menu
          v-if="menuConfig.visible"
          ref="contextMenuRef"
          :data="menuConfig.data"
          :menus="menus"
          @close="closeMenu"
        />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue'
import type { LogicFlowProps } from './types'
import { useLogicFlow}  from './hooks/useLogicFlow'
import { useLogicFlowMenu } from './hooks/useLogicFlowMenu'
import NodePanel from './components/node-panel.vue'
import Control from './components/control.vue'
import ContextMenu from './components/context-menu.vue'

const props = withDefaults(defineProps<LogicFlowProps>(), {
  lightTheme: () => ({}),
  darkTheme: () => ({
    edgeText: {
      color: '#333',
      textWidth: 100,
      fontSize: 12,
    },
  }),
})

const containerRef = useTemplateRef<HTMLDivElement | null>('containerEl')
const menuRef = useTemplateRef<HTMLElement | null>('menuEl')
const contextMenuRef = useTemplateRef<any>('contextMenuRef')

const { menuConfig, closeMenu, bindMenuEvents } = useLogicFlowMenu(
  containerRef,
  menuRef,
  contextMenuRef
)
const { lf } = useLogicFlow(containerRef, props, bindMenuEvents)

const menuStyle = computed<CSSProperties>(() => {
  const config = menuConfig.value
  return {
    left: config.pos.x + 'px',
    top: config.pos.y + 'px',
    visibility: config.show ? 'visible' : 'hidden',
    opacity: config.show ? 1 : 0,
  }
})

watch(
  () => props.model,
  (val) => {
    if (lf.value && val) {
      lf.value.render(val)
    }
  },
  { deep: true }
)

provide('lf', lf)

defineExpose({
  lf,
})
</script>

<style scoped lang="scss">
.lf {
  &-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  &-container {
    width: 100%;
    height: 100%;
  }
  &-node-panel {
    position: absolute;
    left: 20px;
    top: 20px;
    z-index: 10;
  }
  &-toolbar {
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 10;
    background-color: #fff;
    box-shadow: 0 1px 4px #0003;
    border-radius: var(--el-border-radius-base);
  }
  &-context-menu {
    position: absolute;
  }
}

html.dark {
  .lf-toolbar {
    background-color: #000c;
  }
}
</style>
