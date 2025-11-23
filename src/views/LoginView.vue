<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import * as userApi from '../controllers/user.api';
import { ToastService } from '../services/ToastService';

const router = useRouter();
const authStore = useAuthStore();

const username = ref<string>('');
const password = ref<string>('');
const loading = ref<boolean>(false);

async function handleLogin(): Promise<void> {
  if (!username.value || !password.value) {
    ToastService.error('Please enter username and password');
    return;
  }

  loading.value = true;
  try {
    const response = await userApi.login(username.value, password.value);
    if (response.success) {
      authStore.setLoggedIn(true);
      ToastService.success(response.message || 'Login successful');
      await router.push('/');
    }
  } catch (error) {
    console.error('Login failed:', error);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="card w-full max-w-md bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-3xl justify-center mb-4">Login</h2>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div class="form-control">
            <label class="label">
              <span class="label-text">Username</span>
            </label>
            <input
                v-model="username"
                type="text"
                placeholder="Enter username"
                class="input input-bordered"
                required
            />
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input
                v-model="password"
                type="password"
                placeholder="Enter password"
                class="input input-bordered"
                required
            />
          </div>

          <div class="form-control mt-6">
            <button
                type="submit"
                class="btn btn-primary"
                :disabled="loading"
            >
              <span v-if="loading" class="loading loading-spinner"></span>
              <span v-else>Login</span>
            </button>
          </div>
        </form>

        <div class="divider"></div>
        <p class="text-center text-sm text-base-content/60">
          Default credentials: admin / 123
        </p>
      </div>
    </div>
  </div>
</template>