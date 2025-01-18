<template>
  <div v-show="isIframe" class="iframe-box">
    <iframe :src="route.meta.url" frameborder="0" />
  </div>
</template>

<script setup>
import { SPECIAL_ROUTE_TYPE } from '@/const/router'

const route = useRoute()

const isIframe = computed(() => route?.meta?.type === SPECIAL_ROUTE_TYPE.IFRAME)
</script>

<style lang="scss" scoped>
.iframe-box {
  overflow-x: hidden;
  padding: $space-medium-s;
}

.iframe-box,
iframe {
  width: calc(100% - $space-medium-s);
  height: calc(100% - $space-medium-s);
  overflow-x: hidden;
}
</style>
