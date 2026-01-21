<template>
  <div v-show="isIframe" class="iframe-box">
    <iframe :src="(route.meta as RouteMeta).url" frameborder="0" />
  </div>
</template>

<script setup lang="ts">
import { ExternalRouteType } from '@/router/types'
import type { RouteMeta } from '@/router/interface'

const route = useRoute()

const isIframe = computed(() => route?.meta?.type === ExternalRouteType.Iframe)
</script>

<style scoped lang="scss">
.iframe-box {
  overflow-x: hidden;
  padding: 20px;
}

.iframe-box,
iframe {
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  overflow-x: hidden;
}
</style>
