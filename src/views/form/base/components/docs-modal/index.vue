<template>
  <Modal title="表单文档说明" width="62%">
    <el-alert
      type="primary"
      title="参数除了下面的配置项之外还可以透传所有el-form的参数，事件也是"
      style="margin-bottom: 20px"
      :closable="false"
    ></el-alert>
    <data-table
      :columns="columns"
      :data="tableData"
      :show-search="false"
      :show-action="false"
      :show-pagination="false"
      :show-table-header="false"
      :border="false"
    >
      <template #type="{ row }">
        <el-space>
          <div class="type-text">{{ row.type }}</div>
          <el-popover
            placement="top-start"
            trigger="click"
            :popper-style="{ width: 'fit-content', maxWidth: '600px' }"
          >
            <div v-if="isString(row.popover)" class="type-text">
              <el-text type="primary">{{ row.popover }}</el-text>
            </div>
            <component v-else :is="row.popover" />
            <template #reference>
              <div>
                <div v-if="row.popover" class="icon-box">
                  <icon name="Warning" />
                </div>
              </div>
            </template>
          </el-popover>
        </el-space>
      </template>
    </data-table>
  </Modal>
</template>

<script setup lang="ts">
import { isString } from '@/utils/type'
import { useModal } from '@/hooks/useModal'
import DataTable from '@/components/table/index.vue'
import PropsDesc from './props-desc.vue'
import SlotsDesc from './slots-desc.vue'
import RenderDesc from './render-desc.vue'

const { Modal, open, close } = useModal()

const columns = [
  { prop: 'property', label: '属性名', defaultValue: '默认值', width: 180 },
  { prop: 'desc', label: '说明', defaultValue: '默认值' },
  { prop: 'type', label: '类型', defaultValue: '默认值', width: 260 },
].map((item) => ({ ...item, align: 'left' }))
const tableData = [
  {
    property: 'component',
    desc: '需要渲染的组件',
    type: 'string',
    popover:
      'input | select | radio | checkbox | switch | slider | rate | tree-select | date-picker | cascader | slider | rate | tree-select ',
  },
  {
    property: 'prop',
    desc: '字段名，最终会映射在 el-form-item 中',
    type: 'string',
  },
  {
    property: 'label',
    desc: 'el-form-item 标签名',
    type: 'string',
  },
  {
    property: 'show',
    desc: '是否显示',
    type: 'boolean',
    defaultValue: 'true',
  },
  {
    property: 'rules',
    desc: 'el-form-item 校验规则，具体查看el-form文档',
    type: 'object',
    popover: 'FormItemRule[]',
  },
  {
    property: 'formItemProps',
    desc: 'el-form-item 其他属性，具体查看el-form文档',
    type: 'object',
  },
  {
    property: 'props',
    desc: '传递给表单组件的参数，最终都会透传到表单组件中（各个组件属性查看element-plus文档说明）',
    type: 'ComponentProps',
    popover: markRaw(PropsDesc),
  },
  {
    property: 'slots',
    desc: '表单组件插槽，具体查看element-plus文档说明（比如el-input的append、prefix等等）',
    type: 'FormSlot[]',
    popover: markRaw(SlotsDesc),
  },
  {
    property: 'render',
    desc: '自定义渲染函数，用于渲染el-form-item中的自定义内容',
    type: 'RenderComponentContext',
    popover: markRaw(RenderDesc),
  },
  {
    property: 'on',
    desc: '表单组件事件，具体查看element-plus文档说明（比如el-input的change、blur事件等等）',
    type: 'object',
    popover: '{ onChange: (val: any) => { xxxx } }',
  },
  {
    property: 'propsMode',
    desc: '可在props中传入mode来渲染不同形式的单选/多选框 (radio/radio-button、checkbox/checkbox-button)',
    type: 'string',
  },
]

defineExpose({
  open,
  close,
})
</script>

<style lang="scss">
.type-text {
  width: fit-content;
  border-radius: 4px;
  padding: 0.15rem 0.5rem;
  background-color: rgba(0, 0, 0, 0.04);
}

html.dark {
  .type-text {
    background-color: rgba(255, 255, 255, 0.04);
  }
}
</style>
