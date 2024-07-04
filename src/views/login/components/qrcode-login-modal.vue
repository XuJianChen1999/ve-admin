<!--
 * @Author: Xujianchen
 * @Date: 2024-07-04 16:19:57
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-07-04 17:01:17
 * @Description: 二维码登录模拟
-->
<template>
  <Modal :model-value="modelValue" title="登录" @close="updateModelValue({ emit })">
    <div class="code-box flex">
      <qrcode :value="data.value" size="200" />
      <h3>{{ data.value }}登录</h3>
      <Icon :name="data.value" :type="ROUTE_ICON_TYPE.SVG" size="30" />
    </div>
  </Modal>
</template>

<script setup>
import { ModalProps, ModalEmits } from '@/const/modal'
import { ROUTE_ICON_TYPE } from '@/const/router'
import { updateModelValue } from '@/utils/utils'
import Qrcode from '@/components/qrcode'
import Icon from '@/components/icon'

defineProps({
  ...ModalProps,
  data: Object,
})
const emit = defineEmits(ModalEmits)
</script>

<style lang="scss" scoped>
.code-box {
  flex-direction: column;
  justify-content: center;
}
h3 {
  margin: $space-medium-s 0;
}
</style>
