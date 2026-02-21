<template>
  <div class="register flex">
    <div class="register__cover flex">
      <div class="register__title flex">
        <icon name="vite" size="30" svg />
        <span>注册新用户</span>
      </div>
      <img src="@/assets/images/register.png" alt="" srcset="">
    </div>
    <div class="register__content">
      <img src="@/assets/images/register.png" alt="" srcset="">
      <h3>注册新用户🧑🏻‍💻</h3>
      <h5>请输入您的手机号，我们将发送验证码到您的手机号</h5>
      <dynamic-form v-model="formData" :configs="configs" size="large" label-width="0">
        <template #append>
          <div class="register__btn">
            <el-button type="primary" @click="handleNext">{{ formData.bankCard ? '下一步' : '完成' }}</el-button>
            <el-button @click="$router.go(-1)">取消</el-button>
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

interface RegisterFormData {
  // 基本信息
  phone?: string
  email?: string
  code?: string
  // 个人信息
  username?: string
  birthday?: string
  city?: string
  bankCard?: string
  address?: string
}

const formData = ref<RegisterFormData>({
  phone: '',
  email: '',
  code: '',
  username: '',
  birthday: '',
  city: '',
  bankCard: '',
  address: '',
})
const configs = ref<FormConfig[]>([
  {
    prop: 'phone',
    component: 'input',
    props: {
      placeholder: '请输入手机号',
      prefixIcon: () => renderIcon({ name: 'mobile', type: IconTypeMap.Svg }),
    }
  },
  {
    prop: 'email',
    component: 'input',
    props: {
      placeholder: '请输入邮箱',
      prefixIcon: () => renderIcon({ name: 'email', type: IconTypeMap.Svg }),
    }
  },
])
const bankMap = {
  hxb: '华夏银行',
  abc: '农业银行',
  boc: '中国银行',
  bocom: '交通银行',
  ccb: '建设银行',
  ceb: '光大银行',
  cmb: '招商银行',
  cmbc: '民生银行',
  icbc: '工商银行',
  pa: '平安银行',
}
const bankList = Object.entries(bankMap).map(([key, name]) => ({
  name,
  value: key,
  icon: `bank-${key}`,
}))

const handleNext = () => {
  configs.value = [
    {
      prop: 'username',
      component: 'input',
      props: {
        placeholder: '请输入你的用户名',
        prefixIcon: () => renderIcon({ name: 'user', type: IconTypeMap.Svg }),
      }
    },
    {
      prop: 'birthday',
      component: 'date-picker',
      props: {
        placeholder: '请选择出生日期',
      }
    },
    {
      prop: 'city',
      component: 'input',
      props: {
        placeholder: '请输入所在城市',
        prefixIcon: () => renderIcon({ name: 'office-building' }),
      }
    },
    {
      prop: 'bankCard',
      component: 'select',
      props: {
        placeholder: '请选择银行',
        clearable: true,
        options: bankList.map((item) => {
          return {
            label: item.name,
            value: item.value,
            render: () => h('div', { class: 'flex' }, [
              renderIcon({ name: item.icon, type: IconTypeMap.Svg, size: 22, style: {
                marginRight: 'var(--app-spacing-small)',
              } }),
              h('span', item.name)
            ])
          }
        })
      },
      slots: [
        {
          name: 'prefix',
          content: () => renderIcon({ name: 'bank', type: IconTypeMap.Svg }),
        }
      ],
      on: {
        change(value: string) {
          handleBankChange(value)
        },
        clear() {
          handleBankChange('')
        }
      }
    },
    {
      prop: 'address',
      component: 'input',
      props: {
        placeholder: '请输入详细地址',
        prefixIcon: () => renderIcon({ name: 'location' }),
      }
    },
  ]
}

const handleBankChange = (value: string) => {
  formData.value.bankCard = value
  const configIndex = configs.value.findIndex(item => item.prop === 'bankCard')
  if (configIndex === -1) return

  const icon = value ? `bank-${value}` : 'bank'
  configs.value[configIndex]!.slots = [
    {
      name: 'prefix',
      content: () => renderIcon({ name: icon, type: IconTypeMap.Svg }),
    }
  ]
}
</script>

<style scoped lang="scss">
.register {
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
      background: linear-gradient(154deg, #07070915 30%, var(--el-color-primary-light-3) 40%, #07070915 50%);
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
  .register {
    align-items: inherit !important;
  }
  .register__content {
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
  .register__cover {
    display: none;
  }
}
</style>
