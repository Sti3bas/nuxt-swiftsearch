<template>
  <div>
    <NuxtLoadingIndicator color="#000" />
    <NuxtLayout>
      <NuxtPage
        :keepalive="{
          max: 10,
        }"
      />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import "~/assets/css/algolia.css";
</script>
