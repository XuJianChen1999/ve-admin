import { ElMessage, ElTag, ElRate, ElSpace } from 'element-plus'
import { renderIcon } from '@/app/render'
import type { FormConfig, RenderComponentContext } from '@/components/dynamic-form/types'

const formConfig = ref<FormConfig[]>([
  {
    component: 'input',
    prop: 'input',
    label: '输入框',
    rules: [{ required: true, message: '必填' }],
    props: {
      placeholder: '请输入用户名',
      clearable: true,
    },
    slots: [
      {
        name: 'prepend',
        content: () => renderIcon({ name: 'search' }),
      },
      {
        name: 'append',
        content: () => {
          return <ElTag type="primary">我是使用jsx渲染的append slot</ElTag>
        },
      },
    ],
  },
  {
    component: 'input',
    prop: 'textarea',
    label: '文本域',
    formItemProps: {
      required: true,
    },
    props: {
      placeholder: '请输入',
      type: 'textarea',
    },
    renderLabel: () => {
      return <ElTag>文本域</ElTag>
    },
  },
  {
    component: 'select',
    prop: 'select',
    label: '下拉选择',
    props: {
      placeholder: '请选择',
      style: { width: '100%' },
      options: [
        { label: '管理员', value: 'admin' },
        { label: '普通用户', value: 'user' },
      ],
    },
    on: {
      change: (val) => {
        ElMessage({
          message: `你选择了角色: ${val}`,
          type: 'success',
        })
      },
    },
    slots: [
      {
        name: 'header',
        content: '这是自定义的el-select header',
      },
      {
        name: 'footer',
        content: () => h('div', { style: { color: 'red' } }, '我是footer'),
      },
    ],
  },
  {
    component: 'input-tag',
    prop: 'inputTags',
    label: '标签输入框',
    props: {
      placeholder: '输入标签',
    },
  },
  {
    component: 'input-number',
    prop: 'number',
    label: '数字输入框',
    props: {
      placeholder: '请输入数字',
      clearable: true,
    },
  },
  {
    component: 'date-picker',
    prop: 'date',
    label: '日期选择',
    props: {
      type: 'date',
      placeholder: '选择日期',
      prefixIcon: renderIcon({ name: 'schedule', svg: true }),
    },
  },
  {
    component: 'date-picker',
    prop: 'daterange',
    label: '日期范围选择',
    props: {
      type: 'daterange',
      placeholder: '选择日期',
      rangeSeparator: '至',
      startPlaceholder: '什么时候开始',
      endPlaceholder: '结束了',
      prefixIcon: renderIcon({ name: 'schedule', svg: true }),
    },
  },
  {
    component: 'cascader',
    prop: 'cascader',
    label: '级联选择',
    props: {
      placeholder: '级联选择',
      style: { width: '100%' },
      options: [
        {
          value: 'guide',
          label: 'Guide',
          children: [
            {
              value: 'disciplines',
              label: 'Disciplines',
              children: [
                {
                  value: 'consistency',
                  label: 'Consistency',
                },
                {
                  value: 'feedback',
                  label: 'Feedback',
                },
                {
                  value: 'efficiency',
                  label: 'Efficiency',
                },
                {
                  value: 'controllability',
                  label: 'Controllability',
                },
              ],
            },
            {
              value: 'navigation',
              label: 'Navigation',
              children: [
                {
                  value: 'side nav',
                  label: 'Side Navigation',
                },
                {
                  value: 'top nav',
                  label: 'Top Navigation',
                },
              ],
            },
          ],
        },
        {
          value: 'component',
          label: 'Component',
          children: [
            {
              value: 'basic',
              label: 'Basic',
              children: [
                {
                  value: 'layout',
                  label: 'Layout',
                },
                {
                  value: 'color',
                  label: 'Color',
                },
                {
                  value: 'typography',
                  label: 'Typography',
                },
                {
                  value: 'icon',
                  label: 'Icon',
                },
                {
                  value: 'button',
                  label: 'Button',
                },
              ],
            },
            {
              value: 'form',
              label: 'Form',
              children: [
                {
                  value: 'radio',
                  label: 'Radio',
                },
                {
                  value: 'checkbox',
                  label: 'Checkbox',
                },
                {
                  value: 'input',
                  label: 'Input',
                },
                {
                  value: 'input-number',
                  label: 'InputNumber',
                },
                {
                  value: 'select',
                  label: 'Select',
                },
                {
                  value: 'cascader',
                  label: 'Cascader',
                },
                {
                  value: 'switch',
                  label: 'Switch',
                },
                {
                  value: 'slider',
                  label: 'Slider',
                },
                {
                  value: 'time-picker',
                  label: 'TimePicker',
                },
                {
                  value: 'date-picker',
                  label: 'DatePicker',
                },
                {
                  value: 'datetime-picker',
                  label: 'DateTimePicker',
                },
                {
                  value: 'upload',
                  label: 'Upload',
                },
                {
                  value: 'rate',
                  label: 'Rate',
                },
                {
                  value: 'form',
                  label: 'Form',
                },
              ],
            },
            {
              value: 'data',
              label: 'Data',
              children: [
                {
                  value: 'table',
                  label: 'Table',
                },
                {
                  value: 'tag',
                  label: 'Tag',
                },
                {
                  value: 'progress',
                  label: 'Progress',
                },
                {
                  value: 'tree',
                  label: 'Tree',
                },
                {
                  value: 'pagination',
                  label: 'Pagination',
                },
                {
                  value: 'badge',
                  label: 'Badge',
                },
              ],
            },
            {
              value: 'notice',
              label: 'Notice',
              children: [
                {
                  value: 'alert',
                  label: 'Alert',
                },
                {
                  value: 'loading',
                  label: 'Loading',
                },
                {
                  value: 'message',
                  label: 'Message',
                },
                {
                  value: 'message-box',
                  label: 'MessageBox',
                },
                {
                  value: 'notification',
                  label: 'Notification',
                },
              ],
            },
            {
              value: 'navigation',
              label: 'Navigation',
              children: [
                {
                  value: 'menu',
                  label: 'Menu',
                },
                {
                  value: 'tabs',
                  label: 'Tabs',
                },
                {
                  value: 'breadcrumb',
                  label: 'Breadcrumb',
                },
                {
                  value: 'dropdown',
                  label: 'Dropdown',
                },
                {
                  value: 'steps',
                  label: 'Steps',
                },
              ],
            },
            {
              value: 'others',
              label: 'Others',
              children: [
                {
                  value: 'dialog',
                  label: 'Dialog',
                },
                {
                  value: 'tooltip',
                  label: 'Tooltip',
                },
                {
                  value: 'popover',
                  label: 'Popover',
                },
                {
                  value: 'card',
                  label: 'Card',
                },
                {
                  value: 'carousel',
                  label: 'Carousel',
                },
                {
                  value: 'collapse',
                  label: 'Collapse',
                },
              ],
            },
          ],
        },
        {
          value: 'resource',
          label: 'Resource',
          children: [
            {
              value: 'axure',
              label: 'Axure Components',
            },
            {
              value: 'sketch',
              label: 'Sketch Templates',
            },
            {
              value: 'docs',
              label: 'Design Documentation',
            },
          ],
        },
      ],
    },
  },
  {
    component: 'radio',
    prop: 'radio',
    label: '单选',
    props: {
      mode: 'radio-button',
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
        { label: '选项3', value: 'option3' },
        { label: '选项4', value: 'option4' },
        { label: '选项5', value: 'option5' },
      ],
    },
  },
  {
    component: 'checkbox',
    prop: 'checkbox',
    label: '多选',
    props: {
      mode: 'checkbox',
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
        { label: '选项3', value: 'option3' },
        { label: '选项4', value: 'option4' },
        { label: '选项5', value: 'option5', disabled: true },
      ],
    },
  },
  {
    component: 'slider',
    prop: 'slider',
    label: '滑动选择',
    props: {
      min: 0,
      max: 100,
      step: 1,
    },
  },
  {
    component: 'switch',
    prop: 'switch',
    label: '开关',
    props: {
      inlinePrompt: true,
      activeText: '开启',
      inactiveText: '禁用',
    },
  },
  {
    prop: 'rate',
    label: '评分',
    props: {
      min: 0,
      max: 5,
      step: 1,
    },
    render: ({ value, setValue }: RenderComponentContext) => {
      return (
        <ElSpace size={10}>
          <ElTag type="danger">自定义render渲染：</ElTag>
          <ElRate
            model-value={value}
            size="large"
            onUpdate:model-value={(val: number) => setValue(val)}
          />
        </ElSpace>
      )
    },
  },
  {
    component: 'tree-select',
    prop: 'treeSelect',
    label: '树形选择',
    props: {
      data: [
        {
          value: '1',
          label: 'Level one 1',
          children: [
            {
              value: '1-1',
              label: 'Level two 1-1',
              children: [
                {
                  value: '1-1-1',
                  label: 'Level three 1-1-1',
                },
              ],
            },
          ],
        },
        {
          value: '2',
          label: 'Level one 2',
          children: [
            {
              value: '2-1',
              label: 'Level two 2-1',
              children: [
                {
                  value: '2-1-1',
                  label: 'Level three 2-1-1',
                },
              ],
            },
            {
              value: '2-2',
              label: 'Level two 2-2',
              children: [
                {
                  value: '2-2-1',
                  label: 'Level three 2-2-1',
                },
              ],
            },
          ],
        },
        {
          value: '3',
          label: 'Level one 3',
          children: [
            {
              value: '3-1',
              label: 'Level two 3-1',
              children: [
                {
                  value: '3-1-1',
                  label: 'Level three 3-1-1',
                },
              ],
            },
            {
              value: '3-2',
              label: 'Level two 3-2',
              children: [
                {
                  value: '3-2-1',
                  label: 'Level three 3-2-1',
                },
              ],
            },
          ],
        },
      ],
    },
    slots: [
      {
        name: 'label',
        content: (item) => <>{item?.label?.split(' ')?.join(' > ')}</>,
      },
    ],
  },
  {
    component: 'tree',
    prop: 'tree',
    label: '树形控件',
    props: {
      showCheckbox: true,
      data: [
        {
          id: 1,
          label: '节点1',
          children: [
            {
              id: 2,
              label: '节点1-1',
            },
          ],
        },
        {
          id: 3,
          label: '节点2',
        },
      ],
    },
  },
])

export default formConfig
