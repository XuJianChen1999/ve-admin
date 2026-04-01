<template>
  <transition name="slide-up">
    <page
      v-if="
        isLock &&
        ![LOGIN_NAME, NOTFOUND_NAME, NOTFOUND_NAME, 'forgetPassword', 'register'].includes(
          $route.name as string
        )
      "
    />
  </transition>
</template>

<script setup lang="ts">
import { LOGIN_NAME, NOTFOUND_NAME } from '@/constant/router'
import { useLockStore } from '@/stores/modules/lock-screen'
import Page from './page.vue'

const lockStore = useLockStore()

const isLock = computed(() => lockStore.isLock)

const isMounted = ref<boolean>(false)

onMounted(async () => {
  await nextTick()
  isMounted.value = true
})
</script>
