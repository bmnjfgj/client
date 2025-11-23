<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useTheme } from '../composables/useTheme';
import * as userApi from '../controllers/user.api';
import { ToastService } from '../services/ToastService';

const authStore = useAuthStore();
const router = useRouter();
const { currentTheme, themes, setTheme } = useTheme();

async function handleLogout(): Promise<void> {
  try {
    await userApi.logout();
    authStore.setLoggedIn(false);
    ToastService.success('Logged out successfully');
    await router.push('/');
  } catch (error) {
    console.error('Logout failed:', error);
  }
}
</script>

<template>
  <header class="navbar bg-base-200 shadow-lg">
    <div class="navbar-start">
      <RouterLink to="/" class="btn btn-ghost text-xl">Microblog</RouterLink>
    </div>

    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1">
        <li><RouterLink to="/">Feed</RouterLink></li>
        <li v-if="authStore.isLoggedIn"><RouterLink to="/admin/create-author">Create Author</RouterLink></li>
        <li v-if="authStore.isLoggedIn"><RouterLink to="/admin/create-post">Create Post</RouterLink></li>
      </ul>
    </div>

    <div class="navbar-end gap-2">
      <select
          v-model="currentTheme"
          @change="setTheme(currentTheme)"
          class="select select-bordered select-sm"
      >
        <option v-for="theme in themes" :key="theme" :value="theme">
          {{ theme }}
        </option>
      </select>

      <RouterLink v-if="!authStore.isLoggedIn" to="/login" class="btn btn-primary btn-sm">
        Login
      </RouterLink>
      <button v-else @click="handleLogout" class="btn btn-error btn-sm">
        Logout
      </button>
    </div>
  </header>
</template>