<!--
 * @Author: Xujianchen
 * @Date: 2024-08-02 16:59:45
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-08-29 15:40:47
 * @Description: 
-->
<template>
  <Wrapper>
    <el-card shadow="never">
      <el-button
        type="primary"
        style="margin-bottom: 22px;"
        @click="getValue"
      >获取值</el-button>
      <vue-json-pretty
        v-model:data="config.data"
        :deep="config.deep"
        :show-double-quotes="config.showDoubleQuotes"
        :show-line="config.showLine"
        :show-length="config.showLength"
        :show-icon="config.showIcon"
        :show-line-number="config.showLineNumber"
        :editable="config.editable"
        :editable-trigger="config.editableTrigger"
      />
    </el-card>
  </Wrapper>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import VueJsonPretty from 'vue-json-pretty'
import useAuthStore from '@/store/modules/auth'
// import routeMenus from './json-data'
import 'vue-json-pretty/lib/styles.css'

const authStore = useAuthStore()

const config = ref({
  val: JSON.stringify([]),
  data: [],
  showLine: true,
  showLineNumber: true,
  showDoubleQuotes: true,
  showLength: true,
  editable: true,
  showIcon: true,
  editableTrigger: 'click',
  deep: 8,
})

onMounted(() => {
  config.value = {
    ...config.value,
    val: JSON.stringify(authStore.menuList),
    data: authStore.menuList,
  }
})

function getValue() {
  ElMessage.success('打开控制台查看')
  console.log(config.value.data)
}
</script>
