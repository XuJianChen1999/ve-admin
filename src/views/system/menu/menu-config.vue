<template>
  <Modal title="菜单配置" width="620px">
    <el-form :model="formData" label-width="90px">
      <el-divider content-position="left">
        <el-text type="warning">基本配置</el-text>
      </el-divider>
      <el-form-item label="菜单名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入菜单名称" />
      </el-form-item>
      <el-form-item label="英文名称" prop="enName">
        <el-input v-model="formData.enName" placeholder="请输入菜单英文名称" />
      </el-form-item>
      <el-form-item label="菜单图标" prop="iconName">
        <icon-select v-model="formData.iconName" :icon-type="formData.iconType" width="100%" />
      </el-form-item>
      <el-form-item label="路由地址" prop="path">
        <el-input v-model="formData.path" placeholder="请输入路由地址" />
      </el-form-item>
      <el-form-item label="组件路径" prop="componentPath">
        <el-input v-model="formData.componentPath" placeholder="请输入组件路径" />
      </el-form-item>
      <el-divider content-position="left">
        <el-text type="warning">额外配置</el-text>
      </el-divider>
      <el-form-item label="图标类型" prop="iconType">
        <el-radio-group v-model="formData.iconType">
          <el-radio-button :value="IconTypeMap.Svg">SVG图标</el-radio-button>
          <el-radio-button :value="IconTypeMap.ElIcon">ElementPlus图标</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="菜单类型" prop="menuType">
        <el-radio-group v-model="formData.menuType">
          <el-radio-button value="folder">目录</el-radio-button>
          <el-radio-button value="menu">菜单</el-radio-button>
          <el-radio-button value="button">按钮</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="打开方式" prop="openType">
        <el-radio-group v-model="formData.openType">
          <el-radio-button value="component">组件</el-radio-button>
          <el-radio-button :value="ExternalRouteType.Iframe">内嵌</el-radio-button>
          <el-radio-button :value="ExternalRouteType.Link">链接</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否缓存" prop="isKeepAlive">
        <el-radio-group v-model="formData.isKeepAlive">
          <el-radio-button :value="true">缓存</el-radio-button>
          <el-radio-button :value="false">不缓存</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否展示">
        <el-radio-group v-model="formData.isShowMenu">
          <el-radio-button :value="true">展示</el-radio-button>
          <el-radio-button :value="false">不展示</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="固定tab" prop="isFixedTab">
        <el-radio-group v-model="formData.isFixedTab">
          <el-radio-button :value="true">固定</el-radio-button>
          <el-radio-button :value="false">不固定</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-divider content-position="left">
        <el-text type="warning">菜单badge配置</el-text>
      </el-divider>
      <el-form-item label="是否展示">
        <el-switch
          v-model="formData.badge.isShowBadge"
          inline-prompt
          :active-value="true"
          :inactive-value="false"
          active-text="展示"
          inactive-text="不展示"
        />
      </el-form-item>
      <template v-if="formData.badge.isShowBadge">
        <el-form-item label="展示方式">
          <el-radio-group v-model="formData.badge.displayType">
            <el-radio-button value="dot">点</el-radio-button>
            <el-radio-button value="text">文本</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="展示类型">
          <el-radio-group v-model="formData.badge.type">
            <el-radio-button value="primary">primary</el-radio-button>
            <el-radio-button value="success">success</el-radio-button>
            <el-radio-button value="info">info</el-radio-button>
            <el-radio-button value="warning">warning</el-radio-button>
            <el-radio-button value="danger">danger</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="formData.badge.displayType === 'text'" label="展示内容">
          <el-input v-model="formData.badge.value" placeholder="请输入badge展示内容" />
        </el-form-item>
        <el-form-item label="背景色">
          <el-input v-model="formData.badge.color" placeholder="请输入badge背景色" />
        </el-form-item>
        <el-form-item label="自定义样式">
          <json-editor
            v-model="formData.badge.badgeStyle"
            editable
            placeholder="请输入badge自定义样式"
          />
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="close">确定</el-button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import type { IconType } from '@/stores/types/config'
import type { ExternalRoute, RouteMetaBadge } from '@/router/types'
import { ExternalRouteType } from '@/router/types'
import { IconTypeMap } from '@/constant'
import { useModal } from '@/hooks/useModal'
import IconSelect from '@/components/icon-select/index.vue'

const JsonEditor = defineAsyncComponent(() => import('@/components/json-editor/index.vue'))

type MenuModalExposed = {
  open: (data: any) => void
  close: () => void
}

type MenuFormData = {
  name: string
  enName: string
  iconType: IconType
  iconName: string
  path: string
  menuType: 'folder' | 'menu' | 'button'
  openType: ExternalRoute | 'component'
  componentPath?: string
  isKeepAlive?: boolean
  isShowMenu?: boolean
  isFixedTab?: boolean
  badge: RouteMetaBadge & {
    isShowBadge: boolean
    displayType: 'dot' | 'text'
  }
}

const { Modal, modalVisible, modalData, close } = useModal()

const formData = ref<MenuFormData>({
  name: '',
  enName: '',
  iconType: IconTypeMap.Svg,
  iconName: '',
  path: '',
  menuType: 'folder',
  openType: 'component',
  componentPath: '',
  isKeepAlive: true,
  isShowMenu: true,
  isFixedTab: false,
  badge: {
    isShowBadge: false,
    displayType: 'dot',
    type: 'primary',
    value: '',
    color: '',
    badgeStyle: {},
  },
})

const open = (data: any = {}) => {
  if (modalVisible.value) return
  modalVisible.value = true
  modalData.value = data

  if (data) {
    formData.value = {
      name: data.label || data.meta?.title || '',
      enName: data.meta?.enTitle || '',
      iconType: data.meta?.iconType || IconTypeMap.Svg,
      iconName: data.meta?.icon || '',
      path: data.path || '',
      componentPath: data.componentPath || '',
      menuType: data.type || 'menu',
      openType: data.meta?.type || 'component',
      isKeepAlive: data.meta?.isKeepAlive ?? true,
      isShowMenu: !data.meta?.hidden,
      isFixedTab: data.meta?.isAffix || false,
      badge: {
        isShowBadge: !!data.meta?.badge?.value,
        displayType: data.meta?.badge?.isDot ? 'dot' : 'text',
        type: data.meta?.badge?.type || 'primary',
        value: data.meta?.badge?.value || '',
        color: data.meta?.badge?.color || '',
        badgeStyle: data.meta?.badge?.badgeStyle || {
          fontSize: '这是默认添加的一段数据',
          fontWeight: '这是默认添加的一段数据',
          color: '这是默认添加的一段数据',
        },
      },
    }
  }
}

defineExpose<MenuModalExposed>({
  open,
  close,
})
</script>
