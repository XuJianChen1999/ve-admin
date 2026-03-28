<template>
  <div class="login flex">
    <div class="bg-1 login-bg"></div>
    <div class="bg-2 login-bg"></div>
    <div class="bg-3 login-bg"></div>
    <div class="bg-4 login-bg"></div>
    <div class="bg-5 login-bg"></div>
    <div class="login-header flex">
      <div class="login-header__left flex">
        <icon name="vite" size="30" svg />
        <span>{{ baseName }}</span>
      </div>
      <div class="login-header__right">
        <toggle-theme />
        <toggle-color />
        <toggle-language />
      </div>
    </div>
    <div class="login-content">
      <div class="login-content__cover">
        <h3>{{ baseName }}</h3>
        <h4>界面美观的后台管理系统</h4>
      </div>
      <div class="login-content__form">
        <h3>登录</h3>
        <el-segmented v-model="loginType" :options="options" block />
        <component :is="componentsMap[loginType]" @submit="handleLogin" />
        <div v-show="loginType !== LoginTypeEnum.WECHAT" class="login-content__bottom flex">
          <el-link type="primary" @click="$router.push('/forgetPassword')">忘记密码？</el-link>
          <el-link type="primary" @click="$router.push('/register')">注册</el-link>
        </div>
      </div>
    </div>
    <login-other />
    <div class="login-bottom flex">
      <el-space :size="12">
        <el-link size="large" href="https://vuejs.org/" target="_blank">框架</el-link>
        <el-link size="large" href="https://element-plus.org/" target="_blank">组件库</el-link>
        <el-link size="large" href="https://cn.vite.dev/" target="_blank">构建工具</el-link>
      </el-space>
      <div class="login-bottom__copyright">Copyright © 2025 {{ baseName }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { baseName } from '@/constant'
import { login } from '@/api/login'
import { LoginTypeEnum, type LoginType, type UserInfo } from '@/stores/types/user'
import useUserStore from '@/stores/modules/user'
import ToggleTheme from '@/components/config/toggle-theme/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
import ToggleColor from '@/components/config/toggle-color/index.vue'
import LoginOther from './components/login-other/index.vue'

const userStore = useUserStore()

const loginType = ref<LoginType>(LoginTypeEnum.ACCOUNT)

const componentsMap = {
  [LoginTypeEnum.ACCOUNT]: defineAsyncComponent(
    () => import('./components/login-type/account.vue')
  ),
  [LoginTypeEnum.MOBILE]: defineAsyncComponent(() => import('./components/login-type/mobile.vue')),
  [LoginTypeEnum.WECHAT]: defineAsyncComponent(() => import('./components/login-type/wechat.vue')),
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
      : {
        ...model,
        username: model.username || '默认用户名',
      }
  // const res = await login({ ...userInfo, loginType: loginType.value })
  // console.log('🚀🚀🚀 --- handleLogin --- res---', res)

  await userStore.login({
    userInfo,
    token: `${Math.random().toString(36).substring(2)}-${Date.now()}`,
    loginType: loginType.value,
  })
}
</script>

<style>
.login-btn {
  width: 100%;
}
</style>
<style scoped lang="scss">
@use './index.scss';
</style>
