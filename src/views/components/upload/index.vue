<template>
  <Wrapper>
    <el-card
      shadow="never"
      header="上传图像示例"
    >
      <upload v-model="fileUrl" />
      <!-- <upload
          v-model="fileUrl2"
          icon="Upload"
          title="自定义标题和图标"
          icon-size="36"
        />
        <upload
          v-model="fileUrl3"
          round
          title="圆形样式"
        /> -->
    </el-card>

  </Wrapper>
</template>

<script setup>
import Upload from '@/components/upload'

const fileUrl = ref([])
const fileUrl2 = ref([])
const fileUrl3 = ref([])
</script>
