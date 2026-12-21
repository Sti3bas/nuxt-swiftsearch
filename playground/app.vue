<template>
  <div>
    <NuxtLoadingIndicator color="#000" />
    <NuxtPage
      :keepalive="{
        max: 10,
      }"
    />
  </div>
</template>

<script setup lang="ts">
</script>
