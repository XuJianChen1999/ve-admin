<template>
  <div class="upload-file" :style="customStyle">
    <el-upload
      :drag="tag === 'card'"
      :disabled="disabled"
      :auto-upload="autoUpload"
      :action="action"
      :accept="accept"
      :name="name"
      :data="data"
      :show-file-list="showFileList"
      :limit="limit"
      :multiple="multiple"
    >
      <el-button
        v-if="tag === 'button'"
        type="primary"
        :icon="renderIcon({ name: iconName, type: svg ? IconTypeMap.Svg : IconTypeMap.ElIcon })"
        >{{ title || '点击上传' }}</el-button
      >
      <div v-else class="upload-file__card flex">
        <icon :name="iconName" :size="iconSize" :svg="svg" />
        <span>{{ title || '点击上传' }}</span>
      </div>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import { type UploadFileProps, DefaultUploadProps } from '../types'

const props = withDefaults(defineProps<UploadFileProps>(), {
  ...DefaultUploadProps,
  accept: '.pdf,.docx,.xlsx,.xls,.ppt,.pptx,.docx,.doc,video/*,audio/*',
  data: () => ({}),
  customStyle: () => ({}),
})
</script>

<style scoped lang="scss">
:deep(.el-upload-dragger) {
  width: v-bind('props.width');
  height: v-bind('props.height');
  border-radius: v-bind('props.borderRadius');
  &:hover {
    .upload-file__card {
      .el-icon,
      svg,
      span {
        color: var(--el-color-primary) !important;
      }
    }
  }
}

.upload-file {
  &__card {
    flex-direction: column;
    justify-content: center;
    .el-icon,
    svg,
    span {
      color: var(--el-text-color-secondary) !important;
    }
    span {
      font-size: 16px;
      margin-top: var(--app-spacing-small);
    }
  }
}
</style>
