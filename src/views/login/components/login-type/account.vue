<!--
 * @Author: Xujianchen
 * @Date: 2026-01-27 16:37:30
 * @LastEditTime: 2026-04-03 12:05:40
 * @LastEditors: Xujianchen
 * @Description: 账号密码登录
-->
<template>
  <el-form ref="formRef" size="large" :model="formData" :rules="rules">
    <el-form-item prop="username">
      <el-input
        v-model="formData.username"
        placeholder="随便填"
        @focus="emits('focus')"
        @blur="emits('blur')"
      >
        <template #prefix>
          <icon name="user" svg />
        </template>
      </el-input>
    </el-form-item>
    <el-form-item prop="password">
      <el-input v-model="formData.password" placeholder="随便填" type="password">
        <template #prefix>
          <icon name="lock" svg />
        </template>
        <template #append>
          <icon :name="showPassword ? 'eye-invisible' : 'eye'" svg @click="changeShowPassword" />
        </template>
      </el-input>
    </el-form-item>
    <el-form-item prop="verifyCode">
      <el-input v-model="formData.verifyCode" placeholder="随便填" @change="handlePasswordChange">
        <template #prefix>
          <icon name="safety-certificate" svg />
        </template>
      </el-input>
    </el-form-item>
    <div class="flex" style="justify-content: space-between">
      <el-checkbox v-model="formData.rememberMe"> 记住密码 </el-checkbox>
      <el-space :size="20">
        <el-link type="primary" @click="$router.push('/forgetPassword')">忘记密码？</el-link>
        <el-link type="primary" @click="$router.push('/register')">注册</el-link>
      </el-space>
    </div>

    <el-form-item>
      <el-button class="login-btn" type="primary" @click="handleLogin">登录</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import type { UserInfo } from '@/stores/types/user'

const emits = defineEmits<{
  (e: 'submit', model: UserInfo): void
  (e: 'focus'): void
  (e: 'blur'): void
  (e: 'show-password', showPassword: boolean): void
  (e: 'password-change', length: number): void
}>()

const formRef = ref<FormInstance | null>(null)
const formData = ref<UserInfo>({
  username: '',
  password: '',
  verifyCode: '',
  rememberMe: true,
})
const showPassword = ref<boolean>(false)
const rules: FormRules<UserInfo> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  verifyCode: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}

const changeShowPassword = () => {
  showPassword.value = !showPassword.value
  emits('show-password', showPassword.value)
}

const handlePasswordChange = (val: string) => {
  emits('password-change', val.length)
}

const handleLogin = async () => {
  await formRef.value?.validate()
  emits('submit', formData.value)
}
</script>
