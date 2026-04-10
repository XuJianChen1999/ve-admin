<template>
  <div class="flex">
    <div class="icon-box" @click="emits('preview')">
      <icon svg name="eye" />
    </div>
    <!-- <div class="icon-box" @click="(e) => emits('change-theme', e)">
      <icon svg :name="isDark ? 'moon' : 'sun'" />
    </div> -->
    <div class="icon-box">
      <icon
        svg
        :name="copied ? 'check' : 'copy'"
        :color="copied ? 'var(--color-success)' : ''"
        @click="emits('copy')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  copied: boolean
  isDark?: boolean
}>()
const emits = defineEmits<{
  (e: 'preview'): void
  (e: 'change-theme', event: MouseEvent): void
  (e: 'copy'): void
}>()
</script>
