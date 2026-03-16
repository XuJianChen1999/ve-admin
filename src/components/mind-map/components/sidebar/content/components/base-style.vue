<!--
 * @Author: Xujianchen
 * @Date: 2026-03-09 10:41:54
 * @LastEditTime: 2026-03-10 15:37:27
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-基础样式
-->
<template>
  <sidebar-content :visible="isShow" title="基础样式">
    <!-- 背景 -->
    <style-layout title="背景" style="margin-top: 0">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="颜色" name="color">
          <el-color-picker-panel
            v-model="style.backgroundColor"
            :predefine="colorList"
            @change="(val: string) => handleUpdate('backgroundColor', val)"
          />
        </el-tab-pane>
        <el-tab-pane label="图片" name="image">
          <upload-image v-model="images" :limit="1" />
          <style-item
            :cols="[
              { label: '图片重复', lg: 24 },
              { label: '图片位置', lg: 24 },
              { label: '图片大小', lg: 24 },
            ]"
            col-class="col-class"
            fill
          >
            <el-select
              v-model="style.backgroundRepeat"
              :options="backgroundRepeatList"
              @change="(val: string) => handleUpdate('backgroundRepeat', val)"
            />
            <el-select
              v-model="style.backgroundPosition"
              :options="backgroundPositionList"
              @change="(val: string) => handleUpdate('backgroundPosition', val)"
            />
            <el-select
              v-model="style.backgroundSize"
              :options="backgroundSizeList"
              @change="(val: string) => handleUpdate('backgroundSize', val)"
            />
          </style-item>
        </el-tab-pane>
      </el-tabs>
    </style-layout>
    <!-- 连线 -->
    <style-layout title="连线">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '粗细', lg: 12 },
        ]"
      >
        <color
          v-model="style.lineColor"
          @change="(val: string) => handleUpdate('lineColor', val)"
        />
        <el-select
          v-model="style.lineWidth"
          :options="lineWidthList"
          @change="(val: number) => handleUpdate('lineWidth', val)"
        />
      </style-item>
      <style-item
        :cols="[
          { label: '风格', lg: 12 },
          { label: '圆角', lg: 12 },
        ]"
      >
        <el-select
          v-model="style.lineStyle"
          @change="(val: string) => handleUpdate('lineStyle', val)"
        >
          <el-option
            v-for="item in lineList"
            :key="item.value"
            :label="item.name"
            :value="item.value"
            class="lineStyleOption"
            v-html="lineStyleMap[item.value as keyof typeof lineStyleMap]"
          >
          </el-option>
        </el-select>
        <el-select
          v-if="lineRadiusVisible"
          v-model="style.lineRadius"
          @change="(val: number) => handleUpdate('lineRadius', val)"
        >
          <el-option
            v-for="item in [0, 2, 5, 7, 10, 12, 15]"
            :key="item"
            :label="item"
            :value="item"
          >
          </el-option>
        </el-select>
        <el-tag v-else type="warning">无</el-tag>
      </style-item>
      <style-item :cols="2">
        <el-checkbox
          v-model="style.showLineMarker"
          @change="(val: boolean) => handleUpdate('showLineMarker', val)"
          >是否显示箭头</el-checkbox
        >
      </style-item>
    </style-layout>
    <!-- 概要的连线 -->
    <style-layout title="概要的连线">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '粗细', lg: 12 },
        ]"
      >
        <color
          v-model="style.generalizationLineColor"
          @change="(val: string) => handleUpdate('generalizationLineColor', val)"
        />
        <el-select
          v-model="style.generalizationLineWidth"
          :options="lineWidthList"
          @change="(val: number) => handleUpdate('generalizationLineWidth', val)"
        />
      </style-item>
    </style-layout>
    <!-- 关联线 -->
    <style-layout title="关联线">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '粗细', lg: 12 },
        ]"
      >
        <color
          v-model="style.associativeLineColor"
          @change="(val: string) => handleUpdate('associativeLineColor', val)"
        />
        <el-select
          v-model="style.associativeLineWidth"
          :options="lineWidthList"
          @change="(val: number) => handleUpdate('associativeLineWidth', val)"
        />
      </style-item>
      <style-item
        :cols="[
          { label: '激活', lg: 12 },
          { label: '激活', lg: 12 },
        ]"
      >
        <color
          v-model="style.associativeLineActiveColor"
          @change="(val: string) => handleUpdate('associativeLineActiveColor', val)"
        />
        <el-select
          v-model="style.associativeLineActiveWidth"
          :options="lineWidthList"
          @change="(val: number) => handleUpdate('associativeLineActiveWidth', val)"
        />
      </style-item>
      <!-- <style-item :cols="[
          { label: '样式', lg: 12 }
        ]">
          <el-select
            v-model="style.borderDasharray"
            @change="(val: string) => handleUpdate('borderDasharray', val)"
          >
            <el-option
              v-for="item in borderDashedList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
              <svg width="120" height="34">
                <line
                  x1="10"
                  y1="17"
                  x2="110"
                  y2="17"
                  stroke-width="2"
                  :stroke="
                    style.borderDasharray === item.value
                      ? globalConfig.primaryColor
                      : isDark
                        ? '#fff'
                        : '#000'
                  "
                  :stroke-dasharray="item.value"
                />
              </svg>
            </el-option>
          </el-select>
        </style-item> -->
    </style-layout>
    <!-- 关联线文字 -->
    <style-layout title="关联线文字">
      <style-item :cols="[{ label: '字体', lg: 24 }]">
        <el-select
          v-model="style.associativeLineTextFontFamily"
          :options="fontFamilyList"
          @change="(val: string) => handleUpdate('associativeLineTextFontFamily', val)"
        />
      </style-item>
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '字号', lg: 12 },
        ]"
      >
        <color
          v-model="style.associativeLineTextColor"
          @change="(val: string) => handleUpdate('associativeLineTextColor', val)"
        />
        <el-select
          v-model="style.associativeLineTextFontSize"
          :options="fontSizeList"
          @change="(val: number) => handleUpdate('associativeLineTextFontSize', val)"
        />
      </style-item>
    </style-layout>
    <!-- 节点边框风格 -->
    <style-layout v-if="nodeUseLineStyleVisible" title="节点边框风格">
      <style-item :cols="1">
        <el-checkbox
          v-model="style.nodeUseLineStyle"
          @change="(value: boolean) => handleUpdate('nodeUseLineStyle', value)"
          >是否使用只有底边框的风格</el-checkbox
        >
      </style-item>
    </style-layout>
    <!-- 节点内边距 -->
    <style-layout title="节点内边距">
      <style-item :cols="[{ label: '水平', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.paddingX"
          @change="(val: number) => handleUpdate('paddingX', val)"
        />
      </style-item>
      <style-item :cols="[{ label: '垂直', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.paddingY"
          @change="(val: number) => handleUpdate('paddingY', val)"
        />
      </style-item>
    </style-layout>
    <!-- 图片 -->
    <style-layout title="图片">
      <style-item :cols="[{ label: '显示的最大宽度', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.imgMaxWidth"
          @change="(val: number) => handleUpdate('imgMaxWidth', val)"
        />
      </style-item>
      <style-item :cols="[{ label: '显示的最大高度', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.imgMaxHeight"
          @change="(val: number) => handleUpdate('imgMaxHeight', val)"
        />
      </style-item>
    </style-layout>
    <!-- 图标 -->
    <style-layout title="图标">
      <style-item :cols="[{ label: '大小', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.iconSize"
          @change="(val: number) => handleUpdate('iconSize', val)"
        />
      </style-item>
    </style-layout>
    <!-- 二级节点外边距 -->
    <style-layout title="二级节点外边距">
      <el-tabs class="tab" v-model="marginActiveTab" @tab-click="initMarginStyle">
        <el-tab-pane label="二级节点" name="second"></el-tab-pane>
        <el-tab-pane label="三级以下级节点" name="node"></el-tab-pane>
      </el-tabs>
      <style-item :cols="[{ label: '水平', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.marginX"
          @change="(val: number) => handleUpdate('marginX', val)"
        />
      </style-item>
      <style-item :cols="[{ label: '垂直', lg: 24 }]" :size="20">
        <el-slider
          v-model="style.marginY"
          @change="(val: number) => handleUpdate('marginY', val)"
        />
      </style-item>
    </style-layout>
  </sidebar-content>
</template>

<script setup lang="ts">
import type { UploadFile } from '@/components/upload/types'
import { manualSave } from '@/components/mind-map/utils/data'
import {
  supportLineStyleLayoutsMap,
  supportLineRadiusLayouts,
  supportNodeUseLineStyleLayouts,
} from '@/components/mind-map/constant'
import {
  backgroundPositionList,
  backgroundRepeatList,
  backgroundSizeList,
  colorList,
  lineWidthList,
  lineStyleList,
  lineStyleMap,
  fontFamilyList,
  fontSizeList,
} from '@/components/mind-map/components/sidebar/content/config'
import bus from '@/utils/bus'
import useSidebar from '@/components/mind-map/hooks/useSidebar'
import UploadImage from '@/components/upload/image/index.vue'
import Color from '@/components/mind-map/components/base/color.vue'
import styleLayout from '@/components/mind-map/components/base/style-layout.vue'
import StyleItem from '@/components/mind-map/components/base/style-item.vue'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

const mindMap = inject('mindMap') as any
const mindMapData = inject('mindMapData') as any

const { isShow } = useSidebar('baseStyle')

const activeTab = ref<string>('color')
const marginActiveTab = ref<string>('second')
const currentLayout = ref<string>('')
const images = ref<UploadFile[]>([])
const style = ref<Record<string, any>>({
  backgroundColor: '',
  lineColor: '',
  lineWidth: '',
  lineStyle: '',
  showLineMarker: '',
  rootLineKeepSameInCurve: '',
  lineRadius: 0,
  generalizationLineWidth: '',
  generalizationLineColor: '',
  associativeLineColor: '',
  associativeLineWidth: 0,
  associativeLineActiveWidth: 0,
  associativeLineActiveColor: '',
  associativeLineTextFontSize: 0,
  associativeLineTextColor: '',
  associativeLineTextFontFamily: '',
  paddingX: 0,
  paddingY: 0,
  imgMaxWidth: 0,
  imgMaxHeight: 0,
  iconSize: 0,
  backgroundImage: '',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '',
  backgroundSize: '',
  marginX: 0,
  marginY: 0,
  nodeUseLineStyle: false,
})

const nodeUseLineStyleVisible = computed(() =>
  supportNodeUseLineStyleLayouts.includes(currentLayout.value)
)
const lineRadiusVisible = computed(
  () =>
    style.value.lineStyle === 'straight' && supportLineRadiusLayouts.includes(currentLayout.value)
)
const lineList = computed(() => {
  const res: any[] = []
  lineStyleList.forEach((item) => {
    const list = (supportLineStyleLayoutsMap as any)[item.value]
    if (list) {
      if (list.includes(currentLayout.value)) {
        res.push(item)
      }
    } else {
      res.push(item)
    }
  })
  return res
})

const initStyle = () => {
  ;[
    'backgroundColor',
    'lineWidth',
    'lineStyle',
    'showLineMarker',
    'rootLineKeepSameInCurve',
    'lineRadius',
    'lineColor',
    'generalizationLineWidth',
    'generalizationLineColor',
    'associativeLineColor',
    'associativeLineWidth',
    'associativeLineActiveWidth',
    'associativeLineActiveColor',
    'associativeLineTextFontSize',
    'associativeLineTextColor',
    'associativeLineTextFontFamily',
    'paddingX',
    'paddingY',
    'imgMaxWidth',
    'imgMaxHeight',
    'iconSize',
    'backgroundImage',
    'backgroundRepeat',
    'backgroundPosition',
    'backgroundSize',
    'nodeUseLineStyle',
  ].forEach((key: string) => {
    style.value[key] = mindMap.value.getThemeConfig(key)
    if (key === 'backgroundImage' && style.value[key] === 'none') {
      style.value[key] = ''
    }
  })
  initMarginStyle()
  currentLayout.value = mindMap.value.getLayout()
}

const initMarginStyle = () => {
  ;['marginX', 'marginY'].forEach((key) => {
    style.value[key] = mindMap.value.getThemeConfig()[marginActiveTab.value][key]
  })
}

const handleUpdate = (key: string, value: any) => {
  if (key === 'backgroundImage' && value === 'none') {
    style.value[key] = ''
  } else {
    style.value[key] = value
  }
  const mindMapInstance = mindMap.value
  const data = unref(mindMapData)
  data.theme.config[key] = value
  bus.emit('showLoading')
  mindMapInstance.setThemeConfig(data.theme.config)
  bus.emit('updateMindMapData', data)
  manualSave({
    theme: {
      template: mindMapInstance.getTheme(),
      config: mindMapInstance.getThemeConfig(),
    },
  })
}

onMounted(() => initStyle())
</script>

<style>
.col-class {
  margin-bottom: 10px;
}
</style>
<style scoped lang="scss">
:deep(.el-row) {
  margin-top: 10px;
}
:deep(.el-space) {
  width: 100%;
  .el-space__item:last-child {
    flex-grow: 1;
  }
}
:deep(.el-checkbox.el-checkbox--large) {
  height: 32px;
}

html.dark {
  .lineStyleOption {
    svg {
      path {
        stroke: #fff;
      }
    }
  }
}
</style>
