//FIXME: date-picker、time-picker使用时会样式丢失，需要手动引入
import {
  ElInput,
  ElSwitch,
  ElDatePicker,
  ElTimePicker,
  ElSlider,
  ElRate,
} from 'element-plus'
import FormSelect from './components/select'
import FormRadio from './components/radio'
import FormCheckbox from './components/checkbox'

const componentMap = new Map()
const componentList = [
  { name: 'input', component: ElInput },
  { name: 'switch', component: ElSwitch },
  { name: 'date-picker', component: ElDatePicker },
  { name: 'time-picker', component: ElTimePicker },
  { name: 'slider', component: ElSlider },
  { name: 'rate', component: ElRate },
  { name: 'select', component: FormSelect },
  { name: 'radio', component: FormRadio },
  { name: 'checkbox', component: FormCheckbox },
]

componentList.forEach((item) => {
  componentMap.set(item.name, item.component)
})

export function add(name, component) {
  componentMap.set(name, component)
}

export function del(name) {
  componentMap.delete(name)
}

export { componentMap }
