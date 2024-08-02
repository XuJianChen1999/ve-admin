<template>
  <Wrapper>
    <el-card>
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
import VueJsonPretty from 'vue-json-pretty'
import defaultData from './json-data.js'
import 'vue-json-pretty/lib/styles.css'

const config = ref({
  val: JSON.stringify(defaultData),
  data: defaultData,
  showLine: true,
  showLineNumber: true,
  showDoubleQuotes: true,
  showLength: true,
  editable: true,
  showIcon: true,
  editableTrigger: 'click',
  deep: 3,
})

</script>
