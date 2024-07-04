<template>
  <el-form :model="formData" :rules="rules" size="large">
    <el-form-item prop="phone">
      <el-input v-model="formData.phone" placeholder="请输入手机号" prefix-icon="Cellphone">
        <template #prepend>+86</template>
      </el-input>
    </el-form-item>
    <el-form-item prop="password">
      <div class="send-code">
        <el-input v-model="formData.code" placeholder="请输入验证码" prefix-icon="Lock" />
        <el-button>发送验证码</el-button>
      </div>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" style="width: 100%">登录</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import useForm from '@/hooks/useForm'

const { formData } = useForm({
  phone: '',
  code: '',
})

const rules = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  code: [{ required: true, message: '请填写验证码', trigger: 'blur' }],
}
</script>

<style lang="scss" scoped>
.send-code {
  width: 100%;
  display: flex;
  .el-button {
    margin-left: $space-small;
  }
}
</style>
