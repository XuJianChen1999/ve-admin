<template>
  <Wrapper>
    <el-row :gutter="30">
      <el-col :lg="5">
        <el-card shadow="never">
          <el-tree :data="data" :props="defaultProps" style="width: 100%" />
        </el-card>
      </el-col>
      <el-col :lg="19">
        <!-- 搜索区 -->
        <card-form ref="formRef" v-model="formData" :rules="rules">
          <el-row :gutter="30">
            <col-wrapper label="日志名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入日志名称" />
            </col-wrapper>
            <col-wrapper label="操作类型" prop="type">
              <el-select v-model="formData.type" placeholder="请选择操作类型" />
            </col-wrapper>
            <col-wrapper label="操作人" prop="operator">
              <el-select v-model="formData.operator" placeholder="请选择操作人" />
            </col-wrapper>
          </el-row>
          <el-row :gutter="30">
            <col-wrapper label="操作时间" prop="time">
              <el-date-picker
                v-model="formData.time"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                type="date"
                placeholder="请选择操作时间"
              />
            </col-wrapper>
            <col-wrapper label="操作内容" prop="content">
              <el-select v-model="formData.content" placeholder="请选择操作内容" />
            </col-wrapper>
            <col-wrapper>
              <el-button type="primary" @click="search">搜索</el-button>
              <el-button @click="reset">重置</el-button>
            </col-wrapper>
          </el-row>
        </card-form>
      </el-col>
    </el-row>
  </Wrapper>
</template>

<script setup>
import useForm from '@/hooks/useForm'
import CardForm from '@/components/wrapper/card-form'
import ColWrapper from '@/components/wrapper/col'

const { formData, formRef } = useForm({
  name: '',
  type: '',
  operator: '',
  time: '',
  content: '',
})

const rules = {
  name: [{ required: true, message: '请输入日志名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择操作类型', trigger: 'change' }],
  operator: [{ required: true, message: '请选择操作人', trigger: 'change' }],
  time: [{ required: true, message: '请选择操作时间', trigger: 'change' }],
}
const data = [
  {
    label: 'Level one 1',
    children: [
      {
        label: 'Level two 1-1',
        children: [{ abel: 'Level three 1-1-1' }],
      },
    ],
  },
  {
    label: 'Level one 2',
    children: [
      {
        label: 'Level two 2-1',
        children: [{ label: 'Level three 2-1-1' }],
      },
      {
        label: 'Level two 2-2',
        children: [{ label: 'Level three 2-2-1' }],
      },
    ],
  },
  {
    label: 'Level one 3',
    children: [
      {
        label: 'Level two 3-1',
        children: [{ label: 'Level three 3-1-1' }],
      },
      {
        label: 'Level two 3-2',
        children: [{ label: 'Level three 3-2-1' }],
      },
    ],
  },
]

const defaultProps = {
  children: 'children',
  label: 'label',
}

async function search() {
  await formRef.value.formRef.validate()
}

function reset() {
  formRef.value.formRef.resetFields()
}
</script>

<style scoped>
.card-box {
  margin-top: 0;
}
</style>
