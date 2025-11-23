<script setup lang="ts">
import { ToastService } from '../services/ToastService';

function getAlertClass(type: string): string {
  switch (type) {
    case 'success':
      return 'alert-success';
    case 'error':
      return 'alert-error';
    case 'info':
      return 'alert-info';
    default:
      return 'alert-info';
  }
}
</script>

<template>
  <div class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
    <div
        v-for="toast in ToastService.state.toasts"
        :key="toast.id"
        class="alert shadow-lg transition-all"
        :class="getAlertClass(toast.type)"
    >
      <span>{{ toast.message }}</span>
      <button @click="ToastService.remove(toast.id)" class="btn btn-sm btn-circle btn-ghost">✕</button>
    </div>
  </div>
</template>