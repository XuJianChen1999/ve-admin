<!--
 * @Author: Xujianchen
 * @Date: 2026-01-27 16:41:20
 * @LastEditTime: 2026-01-27 16:52:10
 * @LastEditors: Xujianchen
 * @Description: 手机号登录
-->
<template>
  <el-form ref="formRef" size="large" :model="formData" :rules="rules">
    <el-form-item prop="phone">
      <el-input v-model="formData.phone" placeholder="随便填">
        <template #prefix>
          <icon name="mobile" svg />
        </template>
      </el-input>
    </el-form-item>
    <el-form-item prop="verifyCode">
      <el-space>
        <el-input v-model="formData.verifyCode" placeholder="随便填">
          <template #prefix>
            <icon name="safety-certificate" svg />
          </template>
        </el-input>
        <el-button plain>发送验证码</el-button>
      </el-space>
    </el-form-item>
    <el-form-item>
      <el-button class="login-btn" type="primary" @click="handleLogin">登录</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import type { UserInfo } from '@/stores/interface/user'

const emits = defineEmits<{
  (e: 'submit', model: UserInfo): void
}>()

const formRef = ref<FormInstance | null>(null)
const formData = ref<UserInfo>({
  phone: '',
  verifyCode: '',
})

const rules: FormRules<UserInfo> = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  verifyCode: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}

const handleLogin = async () => {
  await formRef.value?.validate()
  emits('submit', { ...formData.value, username: '手机号登录的' })
}
</script>
