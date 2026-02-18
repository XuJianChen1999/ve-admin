<!--
 * @Author: Xujianchen
 * @Date: 2026-01-26 08:39:59
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-02-18 16:09:07
 * @Description: 忘记密码
-->
<template>
  <div class="forget-password flex">
    <div class="forget-password__cover flex">
      <div class="forget-password__title flex">
        <icon name="vite" size="30" svg />
        <span>找回密码</span>
      </div>
      <img src="@/assets/images/forget-password.png" alt="" srcset="">
    </div>
    <div class="forget-password__content">
      <img src="@/assets/images/forget-password.png" alt="" srcset="">
      <h3>找回密码🧑🏻‍💻</h3>
      <h5>请输入您的手机号，我们将发送验证码到您的手机号</h5>
      <dynamic-form v-model="formData" :configs="configs" size="large" label-width="0">
        <template #append>
          <div class="forget-password__btn">
            <el-button type="primary">重置密码</el-button>
            <el-button @click="$router.go(-1)">返回</el-button>
          </div>
        </template>
      </dynamic-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormConfig } from '@/components/dynamic-form/types'
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import DynamicForm from '@/components/dynamic-form/index.vue'

const formData = ref({
  phone: '',
  email: '',
  code: '',
})
const configs: FormConfig[] = [
  {
    prop: 'phone',
    component: 'input',
    props: {
      placeholder: '请输入手机号',
      prefixIcon: () => renderIcon({ name: 'mobile', type: IconTypeMap.Svg }),
    }
  },
  {
    prop: 'password',
    component: 'input',
    props: {
      type: 'password',
      placeholder: '输入新密码',
      prefixIcon: () => renderIcon({ name: 'lock', type: IconTypeMap.Svg }),
    }
  },
]
</script>

<style scoped lang="scss">
.forget-password {
  width: 100%;
  height: 100%;
  background-color: #fff;
  &__title {
    position: absolute;
    top: 16px;
    left: 16px;
    cursor: pointer;
    span {
      font-size: 16px;
      margin-left: 8px;
      color: var(--el-text-color-primary);
    }
  }
  &__cover {
    position: relative;
    width: 50%;
    height: 100%;
    overflow: hidden;
    justify-content: center;
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(154deg, #07070915 30%, var(--el-color-primary-light-3) 48%, #07070915 50%);
      filter: blur(100px);
    }
    img {
      width: 300px;
      height: 300px;
    }
  }
  &__content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 32px;
    img {
      display: none;
      width: 200px;
      height: 200px;
    }
    h3 {
      width: 400px;
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 16px;
      text-align: left;
      color: var(--el-text-color-primary);
    }
    h5 {
      width: 400px;
      font-size: 12px;
      text-align: left;
      margin-bottom: 10px;
      color: var(--el-text-color-secondary);
    }
    .el-form {
      width: 400px;
    }
  }
  &__btn {
    display: flex;
    flex-direction: column;
    margin-top: 6px;
    .el-button {
      width: 100%;
      margin-left: 0;
      &--primary {
        margin-bottom: 12px;
      }
    }
  }
}

@media screen and (max-width: 680px) {
  .forget-password {
    align-items: inherit !important;
  }
  .forget-password__content {
    width: calc(100% - 64px);
    img {
      display: block;
    }
    .el-form,
    h3,
    h5 {
      width: 100%;
    }
  }
  .forget-password__cover {
    display: none;
  }
}
</style>
