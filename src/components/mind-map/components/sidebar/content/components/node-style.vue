<!--
 * @Author: Xujianchen
 * @Date: 2026-03-09 10:47:40
 * @LastEditTime: 2026-03-10 15:32:11
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-节点样式
-->
<template>
  <sidebar-content :visible="isShow" title="节点样式">
    <!-- 文字 -->
    <style-layout title="文字" style="margin-top: 0">
      <style-item :cols="2" col-class="node-style__col">
        <el-select
          v-model="style.fontFamily"
          :options="fontFamilyList"
          @change="(val: string) => handleUpdate('fontFamily', val)"
        />
        <el-select
          v-model="style.fontSize"
          :options="fontSizeList"
          @change="(val: number) => handleUpdate('fontSize', val)"
        />
      </style-item>
      <style-item :cols="4">
        <color v-model="style.color" :size="0" @change="toggleFontStyle">
          <template #reference>
            <el-button>颜色</el-button>
          </template>
        </color>
        <el-button @click="toggleFontWeight">加粗</el-button>
        <el-button @click="toggleFontStyle">斜体</el-button>
        <el-popover
          placement="left"
          :popper-style="{ width: 'max-content', minWidth: 'fit-content' }"
        >
          <template #reference>
            <el-button>划线</el-button>
          </template>
          <el-radio-group
            size="small"
            v-model="style.textDecoration"
            @change="(val: string) => handleUpdate('textDecoration', val)"
          >
            <el-radio-button value="none">无</el-radio-button>
            <el-radio-button value="underline">下划线</el-radio-button>
            <el-radio-button value="line-through">删除线</el-radio-button>
            <el-radio-button value="overline">上划线</el-radio-button>
          </el-radio-group>
        </el-popover>
      </style-item>
    </style-layout>
    <!-- 边框 -->
    <style-layout title="边框">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '样式', lg: 12 },
        ]"
      >
        <color v-model="style.borderColor" :block-bg="style.borderColor" />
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
      </style-item>
      <style-item
        :cols="[
          { label: '宽度', lg: 12 },
          { label: '圆角', lg: 12 },
        ]"
      >
        <el-select
          v-model="style.borderWidth"
          :options="borderWidthList"
          @change="(val: number) => handleUpdate('borderWidth', val)"
        />
        <el-select
          v-model="style.borderRadius"
          :options="borderRadiusList"
          @change="(val: number) => handleUpdate('borderRadius', val)"
        />
      </style-item>
    </style-layout>
    <!-- 背景 -->
    <style-layout title="背景">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '渐变', lg: 12 },
        ]"
      >
        <color
          v-model="style.fillColor"
          @change="(val: string) => handleUpdate('fillColor', val)"
        />
        <el-checkbox v-model="style.gradientStyle" size="large"></el-checkbox>
      </style-item>
      <style-item :cols="2">
        <el-space>
          <div class="flex">
            <span class="label" style="margin-right: 8px">起始</span>
            <color
              v-model="style.startColor"
              block-width="30px"
              label="起始"
              @change="(val: string) => handleUpdate('startColor', val)"
            />
          </div>
          <div class="flex">
            <span class="label" style="margin-right: 8px">结束</span>
            <color
              v-model="style.endColor"
              block-width="30px"
              label="结束"
              @change="(val: string) => handleUpdate('endColor', val)"
            />
          </div>
        </el-space>
        <el-space>
          <span class="label">方向</span>
          <el-select
            v-model="style.gradientDirection"
            :options="gradientList"
            @change="handleChangeGradientDirection"
          />
        </el-space>
      </style-item>
    </style-layout>
    <!-- 形状 -->
    <style-layout title="形状">
      <style-item :cols="2">
        <el-select v-model="style.shape" @change="(val: string) => handleUpdate('shape', val)">
          <el-option v-for="item in shapeList" :key="item" :label="item.label" :value="item.value">
            <svg width="60" height="26" style="margin-top: var(--app-spacing-small)">
              <path
                :d="shapeListMap[item.value as keyof typeof shapeListMap]"
                fill="none"
                :stroke="
                  style.shape === item.value ? globalConfig.primaryColor : isDark ? '#fff' : '#000'
                "
                stroke-width="2"
              ></path>
            </svg>
          </el-option>
        </el-select>
      </style-item>
    </style-layout>
    <!-- 线条 -->
    <style-layout title="线条">
      <style-item
        :cols="[
          { label: '颜色', lg: 12 },
          { label: '样式', lg: 12 },
        ]"
      >
        <color
          v-model="style.lineColor"
          @change="(val: string) => handleUpdate('lineColor', val)"
        />
        <el-select
          v-model="style.lineDasharray"
          @change="(val: string) => handleUpdate('lineDasharray', val)"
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
      </style-item>
      <style-item :cols="[{ label: '宽度', lg: 12 }]">
        <el-select
          v-model="style.width"
          :options="borderWidthList"
          @change="(val: number) => handleUpdate('lineWidth', val)"
        />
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
  </sidebar-content>
</template>

<script setup lang="ts">
import {
  fontFamilyList,
  fontSizeList,
  borderDashedList,
  borderWidthList,
  borderRadiusList,
  shapeList,
  shapeListMap,
  gradientList,
} from '@/components/mind-map/components/sidebar/content/config'
import useConfigStore from '@/stores/modules/config'
import bus from '@/utils/bus'
import useSidebar from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'
import Color from '@/components/mind-map/components/base/color.vue'
import styleLayout from '@/components/mind-map/components/base/style-layout.vue'
import StyleItem from '@/components/mind-map/components/base/style-item.vue'

const configStore = useConfigStore()
const { isShow } = useSidebar('nodeStyle')

const execCommand = inject('execCommand') as any

const isDark = computed(() => configStore.isDark)
const globalConfig = computed(() => configStore.config)

const activeNodes = ref<any[]>([])
const style = ref<Record<string, any>>({
  shape: '',
  paddingX: 0,
  paddingY: 0,
  color: '',
  fontFamily: '',
  fontSize: '',
  lineHeight: '',
  textDecoration: '',
  fontWeight: '',
  fontStyle: '',
  borderWidth: '',
  borderColor: '',
  fillColor: '',
  borderDasharray: '',
  borderRadius: '',
  lineColor: '',
  lineDasharray: '',
  lineWidth: '',
  gradientStyle: false,
  gradientDirection: '',
  startColor: '',
  endColor: '',
})

const initNodeStyle = () => {
  const nodes = activeNodes.value
  if (nodes.length === 0) return
  ;[
    'shape',
    'paddingX',
    'paddingY',
    'color',
    'fontFamily',
    'fontSize',
    'lineHeight',
    'textDecoration',
    'fontWeight',
    'fontStyle',
    'borderWidth',
    'borderColor',
    'fillColor',
    'borderDasharray',
    'borderRadius',
    'lineColor',
    'lineDasharray',
    'lineWidth',
    'gradientStyle',
    'startColor',
    'endColor',
  ].forEach((item) => {
    style.value[item] = nodes[0].getStyle(item, false)
  })
}

const handleChangeGradientDirection = (val: string) => {
  const styleValue = style.value
  activeNodes.value.forEach((node) => {
    execCommand('SET_NODE_STYLE', node, 'gradientStyle', {
      direction: val,
      startColor: styleValue.startColor,
      endColor: styleValue.endColor,
    })
  })
}

const toggleFontStyle = () => {
  if (style.value.fontStyle === 'normal') {
    style.value.fontStyle = 'italic'
  } else {
    style.value.fontStyle = 'normal'
  }
  handleUpdate('fontStyle', style.value.fontStyle)
}

const toggleFontWeight = () => {
  if (style.value.fontWeight === 'normal') {
    style.value.fontWeight = 'bold'
  } else {
    style.value.fontWeight = 'normal'
  }
  handleUpdate('fontWeight', style.value.fontWeight)
}

const onNodeActive = async (event: any) => {
  await nextTick()
  activeNodes.value = [...event[1]]
  initNodeStyle()
}

const handleUpdate = (prop: string, value: any) => {
  style.value[prop] = value
  activeNodes.value.forEach((node) => {
    node.setStyle(prop, style.value[prop])
  })
}

onMounted(() => bus.on('node_active', onNodeActive))
</script>

<style>
.node-style__col {
  padding-right: 0 !important;
}
</style>
<style scoped lang="scss">
:deep(.el-row) {
  margin-top: 10px;
}
:deep(.el-space) {
  width: 100%;
  .el-space__item > * {
    flex: none;
  }
  .el-space__item:nth-child(2) {
    width: 100%;
  }
}
:deep(.el-checkbox.el-checkbox--large) {
  height: 32px;
}
:deep(.el-checkbox.el-checkbox--large .el-checkbox__inner) {
  width: 16px;
  height: 16px;
}

.label {
  white-space: nowrap;
  font-size: 12px;
  color: var(--el-text-color-regular);
}
</style>
