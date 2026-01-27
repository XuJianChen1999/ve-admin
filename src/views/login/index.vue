<template>
  <div class="login flex">
    <img class="login-bg" src="@/assets/images/login-bg.png" alt="" />
    <div class="login-header flex">
      <div class="login-header__left flex">
        <icon name="vite" size="30" svg />
        <span>Vue Admin</span>
      </div>
      <div class="login-header__right">
        <toggle-theme />
        <div class="icon-box">
          <icon name="language" svg />
        </div>
      </div>
    </div>
    <div class="login-content">
      <div class="login-content__cover">
        <h3>Vue Admin</h3>
        <h4>界面美观的后台管理系统</h4>
      </div>
      <div class="login-content__form">
        <h3>登录</h3>
        <el-segmented v-model="loginType" :options="options" />
        <el-form ref="formRef" size="large" :model="formData" :rules="rules">
          <el-form-item prop="username">
            <el-input v-model="formData.username" placeholder="请输入用户名">
              <template #prefix>
                <icon name="user" svg />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="formData.password"
              placeholder="请输入密码"
              type="password"
              show-password
            >
              <template #prefix>
                <icon name="lock" svg />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="verifyCode">
            <el-input v-model="formData.verifyCode" placeholder="请输入验证码">
              <template #prefix>
                <icon name="safety-certificate" svg />
              </template>
            </el-input>
          </el-form-item>
          <el-checkbox v-model="formData.rememberMe"> 记住密码 </el-checkbox>
          <el-form-item>
            <el-button type="primary" @click="handleLogin">登录</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="login-bottom flex">
      <el-space :size="12">
        <el-link size="large" href="https://vuejs.org/" target="_blank">框架</el-link>
        <el-link size="large" href="https://element-plus.org/" target="_blank">组件库</el-link>
        <el-link size="large" href="https://cn.vite.dev/" target="_blank">构建工具</el-link>
      </el-space>
      <div class="login-bottom__copyright">Copyright © 2025 Vue Admin</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { REDIRECT_HOME_NAME } from '@/constant/router'
import { LoginTypeEnum } from '@/stores/interface/user'
import useUserStore from '@/stores/modules/user'
import ToggleTheme from '@/components/toggle-theme/index.vue'

interface LoginForm {
  username: string
  password: string
  verifyCode: string
  rememberMe: boolean
}

const router = useRouter()
const userStore = useUserStore()

const formRef = ref<FormInstance | null>(null)
const formData = ref<LoginForm>({
  username: '',
  password: '',
  verifyCode: '',
  rememberMe: true,
})
const loginType = ref(LoginTypeEnum.ACCOUNT)
const options = [
  { label: '账号登录', value: LoginTypeEnum.ACCOUNT },
  { label: '手机号登录', value: LoginTypeEnum.MOBILE },
]
const rules: FormRules<LoginForm> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  verifyCode: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}

const handleLogin = async () => {
  await formRef.value?.validate()
  await userStore.login({
    userInfo: formData.value,
    token: `${Math.random().toString(36).substring(2)}-${Date.now()}`,
  })
  await userStore.setLoginType(loginType.value)
  router.push(`/${REDIRECT_HOME_NAME}`)
}
</script>

<style scoped lang="scss">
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
      .el-button {
        width: 100%;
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
    &__cover {
      padding: 20px 12px 128px;
      background-size: auto 138px;
      border-radius: 0;
    }
    &__form {
      width: calc(100% - 86px);
      border-radius: 0;
    }
  }
}
</style>
