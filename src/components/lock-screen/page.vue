<template>
  <div
    :class="{ unLockLogin: isShowForm }"
    class="locked"
    @keyup="isShowForm = true"
    @mousedown.stop
    @contextmenu.prevent
  >
    <template v-if="!isShowForm">
      <div class="lock-box">
        <div class="lock">
          <span class="lock-icon" :title="t('layouts.unlock')" @click="isShowForm = true">
            <icon name="Lock" size="30" />
          </span>
        </div>
        <h6 class="tips">{{ t('layouts.clickToUnlock') }}</h6>
      </div>
      <charging :is-mobile="isMobile" />
      <template v-if="!isMobile">
        <div class="local-time">
          <div class="time">{{ hour }}:{{ minute }}</div>
          <div class="date">{{ `${year}-${month}-${day}` }}</div>
        </div>
        <div class="computer-status">
          <span :class="{ offline: !online }" class="network">
            <icon name="wifi" svg size="30" class="network" />
          </span>
          <icon name="api" svg size="30" />
        </div>
      </template>
    </template>
    <template v-else>
      <div class="login-box">
        <el-avatar
          :size="80"
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        />
        <div class="username">{{ t('layouts.username') }}</div>
        <el-input
          v-model="password"
          autofocus
          :placeholder="placeholder"
          type="password"
          prefix-icon="Lock"
        />
        <div class="flex" style="width: 100%; justify-content: space-between">
          <template v-if="lockPassword">
            <el-button link type="primary" @click="hideLockForm">{{ t('common.back') }}</el-button>
            <el-button link type="primary" @click="backLogin"
              >{{ t('common.back') }}{{ t('common.login') }}</el-button
            >
            <el-button link type="primary" @click="onLogin">{{
              t('layouts.enterSystem')
            }}</el-button>
          </template>
          <template v-else>
            <el-button link type="primary" @click="cancel"
              >{{ t('common.cancel') }} {{ t('layouts.lock') }}</el-button
            >
            <el-button link type="primary" @click="confirm"
              >{{ t('common.confirm') }} {{ t('layouts.lock') }}</el-button
            >
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import useOnline from '@/hooks/useOnline'
import useTime from '@/hooks/useTime'
import useLockStore from '@/stores/modules/lock-screen'
import useUserStore from '@/stores/modules/user'
import useConfigStore from '@/stores/modules/config'
import Charging from './charging.vue'

const { t } = useI18n()
const { lockPassword, setLockPassword, toggleLock, verifyLockPassword } = useLockStore()
const { logout } = useUserStore()
const { online } = useOnline()
const { hour, minute, month, day, year } = useTime()

const isShowForm = ref<boolean>(!lockPassword)
const password = ref<string>('')

const placeholder = computed(() =>
  t(`layouts.${lockPassword ? 'lockedPasswordPlaceholder' : 'unlockedPasswordPlaceholder'}`)
)
const isMobile = computed(() => useConfigStore().isMobile)

const confirm = () => {
  const pwd = password.value.trim()
  setLockPassword(pwd)
  hideLockForm()
}

const cancel = () => {
  isShowForm.value = false
  toggleLock(false)
}

const hideLockForm = () => {
  isShowForm.value = false
  password.value = ''
}

const onLogin = () => {
  const pwd = password.value.trim()
  if (!pwd) {
    return ElMessage.warning('password is required')
  }

  if (verifyLockPassword(pwd)) {
    unlock()
  } else {
    return ElMessage.warning('password error')
  }
}

const backLogin = () => {
  isShowForm.value = false
  toggleLock(false)
  logout()
}

const unlock = () => {
  isShowForm.value = false
  toggleLock(false)
}
</script>

<style lang="scss" scoped>
.locked {
  display: flex;
  flex-direction: column;
  position: fixed;
  z-index: 9999;
  inset: 0;
  overflow: hidden;
  background-color: #141414;
  color: var(--el-color-white);

  &.unLockLogin {
    background-color: rgb(0 0 0 / 50%);
    backdrop-filter: blur(7px);
  }

  .setting-box,
  .login-box {
    display: flex;
    position: absolute;
    top: 45%;
    left: 50%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 260px;
    transform: translate(-50%, -50%);

    > * {
      margin-bottom: 14px;
    }

    .username {
      font-size: $font-size-large-x;
      font-weight: 700;
      margin: 18px 0;
      margin-bottom: $font-size-large-x;
    }
  }

  .lock-box {
    font-size: 34px;
    margin-top: 5vh;
    cursor: pointer;
    .tips {
      color: var(--el-color-white);
      text-align: center;
      margin-bottom: 75px;
    }

    .lock {
      display: flex;
      justify-content: center;

      .lock-icon {
        .anticon-unlock {
          display: none;
        }

        &:hover .anticon-unlock {
          display: initial;
        }
      }
    }
  }

  .local-time {
    position: absolute;
    bottom: 60px;
    left: 60px;
    font-family: helvetica;

    .time {
      font-size: 70px;
      height: 60px;
      margin-bottom: 15px;
    }

    .date {
      font-size: 35px;
    }
  }

  .computer-status {
    position: absolute;
    right: 60px;
    bottom: 60px;
    font-size: 24px;

    > * {
      margin-left: 14px;
    }

    .network {
      position: relative;

      &.offline::before {
        content: '';
        position: absolute;
        z-index: 10;
        top: 50%;
        left: 50%;
        width: 2px;
        height: 28px;
        transform: translate(-50%, -50%) rotate(45deg);
        background-color: var(--el-color-danger);
      }
    }
  }
}
</style>
