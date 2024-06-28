<template>
  <transition name="slide-up">
    <page v-if="isLock && $route.name !== 'login'" />
  </transition>
</template>

<script setup>
import useLockStore from '@/store/lock-screen'
import Page from './page'

const lockStore = useLockStore()

const isLock = computed(() => lockStore.isLock)

const isMounted = ref(false)

onMounted(async () => {
  await nextTick()
  isMounted.value = true
})
</script>
