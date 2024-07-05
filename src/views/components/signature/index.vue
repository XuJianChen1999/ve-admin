<template>
  <Wrapper>
    <signature @save="save" />
  </Wrapper>
</template>

<script setup>
import Signature from '@/components/signature'

function save(data) {
  console.log(data)
}
</script>
