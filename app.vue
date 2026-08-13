<script setup lang="ts">
onMounted(() => {
  document.documentElement.classList.add('is-loading')
})
</script>

<template>
  <div class="app">
    <NuxtRouteAnnouncer />
    <div class="bg-layer" />
    <div class="grain-layer" />
    <SitePreloader />
    <SiteCursor />
    <main>
      <NuxtPage />
    </main>
  </div>
</template>
