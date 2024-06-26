<template>
  <div v-show="isIframe" class="iframe-box">
    <iframe :src="route.meta.url" frameborder="0" />
  </div>
</template>

<script setup>
const route = useRoute()

const isIframe = computed(() => route?.meta?.type === 'iframe')
</script>

<style lang="scss" scoped>
.iframe-box {
  padding: $space-medium-s;
}

.iframe-box,
iframe {
  width: 100%;
  height: 100%;
}
</style>
