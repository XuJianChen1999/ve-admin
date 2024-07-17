<!--
 * @Author: Xujianchen
 * @Date: 2024-07-04 09:37:14
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-07-16 09:51:23
 * @Description: 账号密码登录
-->
<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="rules"
    size="large"
  >
    <el-form-item prop="username">
      <el-input
        v-model="formData.username"
        placeholder="随便填"
        prefix-icon="User"
      />
    </el-form-item>
    <el-form-item prop="password">
      <el-input
        v-model="formData.password"
        type="password"
        placeholder="随便填"
        show-password
        prefix-icon="Lock"
        @keyup.enter="handleLogin"
      />
    </el-form-item>
    <el-form-item
      prop="code"
      class="verify-code"
    >
      <el-input
        v-model="formData.imgCode"
        placeholder="请输入验证码"
        prefix-icon="PriceTag"
      >
        <template #append>
          <image-verify-code v-model="imgCode" />
        </template>
      </el-input>
    </el-form-item>
    <el-form-item>
      <el-row
        justify="space-between"
        style="width: 100%"
      >
        <el-col :span="12">
          <el-checkbox
            v-model="formData.isRemember"
            label="记住我"
          />
        </el-col>
        <el-col
          :span="12"
          style="text-align: right"
        >
          <el-link
            type="danger"
            :underline="false"
            @click="$router.push('/forgetPassword')"
          >忘记密码？</el-link>
        </el-col>
      </el-row>
    </el-form-item>
    <el-form-item>
      <el-button
        type="primary"
        style="width: 100%"
        @click="handleLogin"
      >登录</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import useForm from '@/hooks/useForm'
import useUserStore from '@/store/user'
import ImageVerifyCode from './image-verify-code'

const { formData, formRef } = useForm({
  username: '',
  password: '',
  imgCode: '',
  isRemember: true,
})
const { login } = useUserStore()

const imgCode = ref('1234')
const rules = {
  username: [{ required: true, message: '账号不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '密码不能为空', trigger: 'blur' }],
}

async function handleLogin() {
  await formRef.value?.validate()
  login({ ...formData.value })
}
</script>
