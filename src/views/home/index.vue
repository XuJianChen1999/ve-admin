<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 15:07:49
 * @LastEditTime: 2026-01-21 08:51:35
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div>
    <Modal ref="modalRef" @close="close">
      <template #header>header</template>
      <div>1111</div>
    </Modal>
    <el-button type="primary" @click="open">{{ $t('home.name') }}</el-button>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useModal from '@/hooks/useModal'

const { Modal, open, modalRef } = useModal('dialog', {
  title: '11111',
})

const close = async () => {
  ElMessage.success('关闭成功')
  console.log(modalRef.value)
}
</script>
