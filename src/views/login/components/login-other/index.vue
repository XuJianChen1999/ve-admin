<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 09:54:49
 * @LastEditTime: 2026-03-30 12:07:31
 * @LastEditors: Xujianchen
 * @Description: 其他登录方式
-->
<template>
  <div class="login-other flex">
    <div class="login-other__divider flex">
      <div class="login-other__line"></div>
      <div class="login-other__text">其他登录方式</div>
      <div class="login-other__line"></div>
    </div>
    <el-space :size="18">
      <div
        v-for="item in ['apple', 'alipay', 'QQ', 'github', 'google']"
        :key="item"
        class="icon-box"
        @click="() => openModal(item)"
      >
        <icon :name="item" :size="item === 'google' ? 18 : 22" svg />
      </div>
    </el-space>
  </div>
  <Modal
    v-model="modalVisible"
    center
    :title="`${current}登录`"
    :show-footer="false"
    :show-fullscreen="false"
    :width="modalWidth"
  >
    <qrcode v-model="current" :logo-src="logoSrc" :wrap-style="{ margin: '0 auto' }" />
  </Modal>
</template>

<script setup lang="ts">
import { useModal } from '@/hooks/useModal'
import Qrcode from '@/components/qrcode/index.vue'

const { Modal, modalVisible, modalWidth, open } = useModal()

const current = ref<string>('')
const logoSrc = computed(
  () => new URL(`../../../../assets/svg/${current.value}.svg`, import.meta.url).href
)

const openModal = (item: string) => {
  current.value = item
  open()
}
</script>

<style scoped lang="scss">
.login-other {
  position: relative;
  z-index: 2;
  overflow: hidden;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  &__divider {
    margin: 20px 0;
  }
  &__line {
    flex: 1;
    width: 200px;
    height: 1px;
    background-color: var(--el-border-color);
  }
  &__text {
    color: var(--el-text-color-primary);
    font-size: 14px;
    margin: 0 12px;
  }
}
</style>
