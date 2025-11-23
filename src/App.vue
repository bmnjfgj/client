<script setup lang="ts">
import AppHeader from './components/AppHeader.vue';
import AppToast from './components/AppToast.vue';
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />

    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="footer footer-center p-4 bg-base-300 text-base-content">
      <aside>
        <p>© 2025 Microblog. Built with Vue 3 & DaisyUI</p>
      </aside>
    </footer>

    <AppToast />
  </div>
</template>

<style>
</style>