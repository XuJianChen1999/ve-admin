<template>
  <div
    :class="['login-content', { 'is-split': layout !== 'center', 'is-right': layout === 'right' }]"
  >
    <!-- Cover -->
    <div v-if="['left', 'right'].includes(layout) && !isMobile" class="login-content__cover">
      <h4 class="login-content__desc" v-show="columnType === 'picture'">界面美观的后台管理系统</h4>
      <img v-if="columnType === 'picture'" src="@/assets/images/login-cover.png" alt="" />
      <div v-else class="login-content__brow">
        <animation-brow
          :isTyping="isTyping"
          :showPassword="showPassword"
          :passwordLength="passwordLength"
        />
      </div>
    </div>

    <!-- 表单区域 -->
    <div class="login-content__form">
      <div class="login-content__body">
        <h3>Welcome to {{ baseName }}👏</h3>
        <h5>请在下方进行登录，登录后即可查看系统内容</h5>
        <el-segmented v-model="loginType" :options="options" size="large" block />
        <component
          :is="componentsMap[loginType]"
          @submit="handleLogin"
          @focus="isTyping = true"
          @blur="isTyping = false"
          @show-password="(val: boolean) => (showPassword = val)"
          @password-change="(val: number) => (passwordLength = val)"
        />
      </div>
      <login-other />
      <div class="login-content__bottom">
        <el-space :size="24">
          <el-link size="large" href="https://vuejs.org/" target="_blank">框架</el-link>
          <el-link size="large" href="https://element-plus.org/" target="_blank">组件库</el-link>
          <el-link size="large" href="https://cn.vite.dev/" target="_blank">构建工具</el-link>
        </el-space>
        <div class="login-bottom__copyright">Copyright © 2025 {{ baseName }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LoginLayoutType } from '@/stores/types/user'
import type { LoginType, UserInfo } from '@/stores/types/user'
import { LoginTypeEnum } from '@/stores/types/user'
import { baseName } from '@/constant'
import { useUserStore } from '@/stores/modules/user'
import LoginOther from '../login-other/index.vue'
import AnimationBrow from '../animation-brow/index.vue'

const props = defineProps<{
  layout: LoginLayoutType
  isMobile: boolean
  columnType: string
}>()

const userStore = useUserStore()

const loginType = ref<LoginType>(LoginTypeEnum.ACCOUNT)
const isTyping = ref(false)
const showPassword = ref(false)
const passwordLength = ref(0)
const componentsMap = {
  [LoginTypeEnum.ACCOUNT]: defineAsyncComponent(() => import('../login-type/account.vue')),
  [LoginTypeEnum.MOBILE]: defineAsyncComponent(() => import('../login-type/mobile.vue')),
  [LoginTypeEnum.WECHAT]: defineAsyncComponent(() => import('../login-type/wechat.vue')),
}
const options = [
  { label: '账号登录', value: LoginTypeEnum.ACCOUNT },
  { label: '手机号登录', value: LoginTypeEnum.MOBILE },
  { label: '微信登录', value: LoginTypeEnum.WECHAT },
]

const handleLogin = async (model: UserInfo) => {
  const userInfo =
    loginType.value === LoginTypeEnum.WECHAT
      ? {
          username: '微信用户',
          password: '123456',
          phone: 'phone',
        }
      : { ...model, username: model.username || '用户' }
  // await login({ ...userInfo, loginType: loginType.value })
  await userStore.login({
    userInfo,
    token: `${Math.random().toString(36).substring(2)}-${Date.now()}`,
    loginType: loginType.value,
  })
}
</script>

<style scoped lang="scss">
@use '../../styles/layout.scss';
</style>
