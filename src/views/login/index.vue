<template>
  <div class="login flex">
<<<<<<< HEAD
    <div class="bg-1 login-bg"></div>
    <div class="bg-2 login-bg"></div>
    <div class="bg-3 login-bg"></div>
    <div class="bg-4 login-bg"></div>
    <div class="bg-5 login-bg"></div>
=======
    <img class="login-bg" src="@/assets/images/login-bg.png" alt="" />
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    <div class="login-header flex">
      <div class="login-header__left flex">
        <icon name="vite" size="30" svg />
        <span>{{ baseName }}</span>
      </div>
      <div class="login-header__right">
        <toggle-theme />
<<<<<<< HEAD
        <toggle-color />
        <toggle-language />
=======
        <div class="icon-box">
          <icon name="language" svg />
        </div>
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
      </div>
    </div>
<<<<<<< HEAD
    <login-other />
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
<<<<<<< HEAD
import { LoginTypeEnum, type LoginType, type UserInfo } from '@/stores/types/user'
import useUserStore from '@/stores/modules/user'
import ToggleTheme from '@/components/config/toggle-theme/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
import ToggleColor from '@/components/config/toggle-color/index.vue'
import LoginOther from './components/login-other/index.vue'

const userStore = useUserStore()

const loginType = ref<LoginType>(LoginTypeEnum.WECHAT)

const componentsMap = {
  [LoginTypeEnum.ACCOUNT]: defineAsyncComponent(
    () => import('./components/login-type/account.vue')
  ),
  [LoginTypeEnum.MOBILE]: defineAsyncComponent(() => import('./components/login-type/mobile.vue')),
  [LoginTypeEnum.WECHAT]: defineAsyncComponent(() => import('./components/login-type/wechat.vue')),
=======
import { REDIRECT_HOME_NAME } from '@/constant/router'
import { LoginTypeEnum, type LoginType, type UserInfo } from '@/stores/interface/user'
import useUserStore from '@/stores/modules/user'
import ToggleTheme from '@/components/toggle-theme/index.vue'

const router = useRouter()
const userStore = useUserStore()

const loginType = ref<LoginType>(LoginTypeEnum.ACCOUNT)
const componentsMap = {
  [LoginTypeEnum.ACCOUNT]: defineAsyncComponent(
    () => import('./components/login-types/account.vue')
  ),
  [LoginTypeEnum.MOBILE]: defineAsyncComponent(() => import('./components/login-types/mobile.vue')),
  [LoginTypeEnum.WECHAT]: defineAsyncComponent(() => import('./components/login-types/wechat.vue')),
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
}
const options = [
  { label: '账号登录', value: LoginTypeEnum.ACCOUNT },
  { label: '手机号登录', value: LoginTypeEnum.MOBILE },
  { label: '微信登录', value: LoginTypeEnum.WECHAT },
]

const handleLogin = async (model: UserInfo) => {
<<<<<<< HEAD
  const userInfo =
    loginType.value === LoginTypeEnum.WECHAT
      ? {
          username: '微信用户',
          password: '123456',
          phone: 'phone',
        }
      : model
  await userStore.login({
    userInfo,
    token: `${Math.random().toString(36).substring(2)}-${Date.now()}`,
    loginType: loginType.value,
  })
=======
  await userStore.login({
    userInfo: model,
    token: `${Math.random().toString(36).substring(2)}-${Date.now()}`,
    loginType: loginType.value,
  })
  await userStore.setLoginType(loginType.value)
  router.push(`/${REDIRECT_HOME_NAME}`)
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
}
</script>

<style>
.login-btn {
  width: 100%;
}
</style>
<style scoped lang="scss">
<<<<<<< HEAD
@use './index.scss';
=======
html.dark {
  .login-bg {
    filter: brightness(0);
  }
}

.login {
  --login-radius: calc(var(--el-border-radius-base) + 2px);

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  align-items: center;
  flex-direction: column;

  &-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    position: absolute;
    transition: filter 0.3s;
  }
  &-header {
    position: relative;
    padding: 20px;
    width: calc(100% - 40px);
    justify-content: space-between;

    &__left {
      color: var(--el-text-color);
      font-size: 18px;
      font-weight: 600;
      span {
        margin-left: 12px;
      }
    }
    &__right {
      display: flex;
      padding: 2px 12px;
      border-radius: 24px;
      background-color: var(--app-bg-white);
      cursor: pointer;
    }
  }
  &-content {
    position: relative;
    display: flex;
    width: 920px;
    max-width: 100%;
    height: 470px;
    margin-top: 80px;
    background-color: var(--app-bg-white);
    border-radius: var(--login-radius);
    box-shadow:
      0 1px 2px -2px var(--el-color-primary-light-7),
      0 3px 6px 0 var(--el-color-primary-light-8),
      0 5px 12px 4px var(--el-color-primary-light-9);
    &__cover {
      flex: 1;
      padding: 30px 10px;
      border-radius: var(--login-radius) 0 0 var(--login-radius);
      background-color: var(--el-color-primary);
      background-image: url('@/assets/images/login-cover.png');
      background-repeat: no-repeat;
      background-position: center;
      background-size: contain;
      h3 {
        color: var(--el-color-white);
        text-align: center;
        font-size: 24px;
      }
      h4 {
        color: rgba(255, 255, 255, 0.66);
        font-size: 14px;
        text-align: center;
        margin-top: 12px;
      }
    }
    &__form {
      width: 330px;
      padding: 30px 43px 0;
      flex-shrink: 0;
      background-color: var(--app-bg-white);
      border-radius: 0 var(--el-border-radius-base) var(--el-border-radius-base) 0;
      h3 {
        font-size: 24px;
        font-weight: bold;
        color: var(--el-text-color);
      }
      .el-segmented {
        margin: 20px 0;
      }
    }
  }
  &-bottom {
    position: absolute;
    bottom: 30px;
    left: 50%;
    width: 100%;
    flex-direction: column;
    justify-content: center;
    transform: translateX(-50%);
    &__copyright {
      color: var(--el-text-color-regular);
      font-size: 14px;
      margin-top: 12px;
    }
  }
}

@media screen and (max-width: 680px) {
  .login-content {
    display: block;
    height: auto;
    margin-top: 0;
    box-shadow: none;
    &__cover {
      padding: 20px 12px 128px;
      background-size: auto 138px;
      border-radius: 0;
    }
    &__form {
      width: calc(100% - 86px);
      border-radius: 0;
    }
    &__wechat {
      padding-bottom: 20px;
    }
  }
}
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
</style>
