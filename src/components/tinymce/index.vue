<!--
 * @Author: Xujianchen
 * @Date: 2026-01-30 09:22:21
 * @LastEditTime: 2026-03-20 10:14:41
 * @LastEditors: Xujianchen
 * @Description: tinymce编辑器
-->
<template>
  <Editor
    :id="id"
    :ref="changeRef"
    v-model="modelValue"
    licenseKey="gpl"
    :init="editorConfig"
    :disabled="disabled"
    :placeholder="placeholder"
    tinymce-script-src="/tinymce/tinymce.min.js"
    @init="(event: any, editor: any) => handleEmit('init', event, editor)"
    @change="(event: any, editor: any) => handleEmit('change', event, editor)"
  />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { ElMessage } from 'element-plus'
import { ThemeKeys } from '@/constant'
import type { ComponentInstance } from 'vue'
import type { TinyMCEVueEditor, TinyMCEProps, TinyMCEEmits, TinyMCEExposed } from './types'
import useConfigStore from '@/stores/modules/config'

const Editor = defineAsyncComponent(() => import('@tinymce/tinymce-vue'))

const modelValue = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<TinyMCEProps>(), {
  id: 'tinymce-editor',
  placeholder: '请输入内容',
  height: 500,
  theme: ThemeKeys.LightKey,
  initOptions: () => ({
    base_url: '/tinymce',
    suffix: '.min',
    language: 'zh_CN',
    language_url: '/tinymce/langs/zh_CN.js',
    promotion: false, // 去掉右上角 "Upgrade" 按钮
    branding: false, // 去掉左下角 "TinyMCE" 水印
    plugins:
      'preview searchreplace autolink directionality visualblocks visualchars fullscreen image link media code codesample table charmap pagebreak nonbreaking anchor insertdatetime advlist lists wordcount autosave emoticons',
    toolbar: [
      'fullscreen undo redo | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | link image media | bullist numlist | blockquote subscript superscript removeformat ',
      'styleselect formatselect fontselect fontsizeselect | table image media emoticons charmap pagebreak insertdatetime selectall visualblocks searchreplace | code preview | lineheight',
    ],
    file_picker_types: 'file image media',
    images_upload_handler: (blobInfo: any, progress: number) =>
      new Promise((resolve) => {
        const file = blobInfo.blob()
        console.log(file, blobInfo, progress)
        ElMessage.success(`你选择了图片: ${file.name}`)
        resolve('success')
      }),
    file_picker_callback: (_callback: Function, _value: string, meta: any) => {
      const input = document.createElement('input')
      input.setAttribute('type', 'file')

      // 根据类型限制文件格式
      if (meta.filetype === 'image') {
        input.setAttribute('accept', 'image/*')
      } else if (meta.filetype === 'media') {
        input.setAttribute('accept', 'video/*,audio/*')
      } else {
        input.setAttribute('accept', '*/*') // 普通文件 (PDF, Doc 等)
      }

      // 监听文件选择
      input.onchange = async function () {
        const file = (this as any).files[0]
        console.log(file)
        ElMessage.success(`你选择了文件: ${file.name}`)
      }

      input.click()
    },
  }),
})
const emits = defineEmits<TinyMCEEmits>()

const configStore = useConfigStore()

const tinymceRef = ref<TinyMCEVueEditor>()
const isInit = ref<boolean>(false)
const instance = getCurrentInstance()!

const isDark = computed(() => configStore.isDark)
const isMobile = computed(() => configStore.isMobile)
const editorConfig = computed(() => {
  const options = { ...props.initOptions }
  const isDarked = isDark.value

  options.skin = isDarked ? 'oxide-dark' : 'oxide'
  options.content_css = isDarked ? 'dark' : 'default'
  options.license_key = 'gpl'

  return options
})

watch(
  () => isMobile.value,
  (newVal) => {
    if (!newVal) return
    tinymceRef.value?.rerender()
  }
)
watch(isDark, () => handleThemeChange(isDark.value))

const handleEmit = (eventName: 'init' | 'change', event: any, editor: any) => {
  if (eventName === 'init') {
    isInit.value = true
    handleThemeChange(props.theme === ThemeKeys.DarkKey)
  }

  ;(emits as any)(eventName, { event, editor })
}

const handleThemeChange = (isDarked: boolean) => {
  const tiny = (window as any).tinymce
  const editor = tiny?.get(props.id)
  if (!tiny || !editor) return

  const baseURL = tiny.baseURL
  const skinName = isDarked ? 'oxide-dark' : 'oxide'
  const contentCss = isDarked ? 'dark' : 'default'
  const skinHref = `${baseURL}/skins/ui/${skinName}/skin.min.css`
  let skinLink = document.getElementById('tinymce-skin-proxy') as HTMLLinkElement

  if (skinLink) {
    skinLink.href = skinHref
  } else {
    const link = document.createElement('link')
    link.id = 'tinymce-skin-proxy'
    link.rel = 'stylesheet'
    link.href = skinHref
    document.head.appendChild(link)
  }

  const contentCssUrl = `${baseURL}/skins/content/${contentCss}/content.min.css`
  editor.dom.loadCSS(contentCssUrl)

  const body = editor.getBody()
  if (isDarked) {
    body.style.setProperty('background-color', '#222f3e', 'important')
    body.style.setProperty('color', '#fff', 'important')
  } else {
    body.style.setProperty('background-color', '#fff', 'important')
    body.style.setProperty('color', '#333', 'important')
  }
}

const getValue = () => {
  const globalTinymce = (window as any).tinymce
  const result = {
    html: globalTinymce.get(props.id).getContent(),
    activeHtml: globalTinymce.activeEditor.getContent(),
    text: globalTinymce.activeEditor.getContent({ format: 'text' }),
  }

  return result
}

const clear = () => {
  modelValue.value = ''
  const editor = tinymceRef.value?.getEditor()
  editor?.setContent('')
  editor?.undoManager?.clear()
  emits('clear')
}

const changeRef = (exposed: any) => {
  const editor = exposed as TinyMCEVueEditor
  instance!.exposed = { ...editor, getValue, clear, isInit }
}

defineExpose({} as ComponentInstance<TinyMCEExposed>)
</script>

<style lang="scss">
@use './index.scss';
</style>
