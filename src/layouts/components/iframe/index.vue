<template>
  <div v-show="isIframe" class="iframe-box">
    <iframe :src="(route.meta as RouteMeta).url" frameborder="0" />
  </div>
</template>

<script setup lang="ts">
import { ExternalRouteType } from '@/router/types'
import type { RouteMeta } from '@/router/types'

const route = useRoute()

const isIframe = computed(() => route?.meta?.type === ExternalRouteType.Iframe)
</script>

<style scoped lang="scss">
.iframe-box {
  overflow: hidden;
  width: 100%;
  height: 100%;
}

iframe {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}
</style>
