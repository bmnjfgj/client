<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthors } from '../composables/useAuthors';
import { AVATARS } from '../types';
import { ToastService } from '../services/ToastService';

const router = useRouter();
const { createAuthor, creating } = useAuthors();

const name = ref<string>('');
const selectedAvatar = ref<string>(AVATARS[0]);

async function handleSubmit(): Promise<void> {
  if (!name.value.trim()) {
    ToastService.error('Please enter a name');
    return;
  }

  const author = await createAuthor(name.value, selectedAvatar.value);
  if (author) {
    await router.push(`/author/${author.id}`);
  }
}
</script>

<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-4xl font-bold mb-8">Create New Author</h1>

    <form @submit.prevent="handleSubmit" class="card bg-base-100 shadow-xl">
      <div class="card-body space-y-6">
        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Author Name</span>
          </label>
          <input
              v-model="name"
              type="text"
              placeholder="Enter author name"
              class="input input-bordered"
              required
          />
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Select Avatar</span>
          </label>
          <div class="grid grid-cols-4 md:grid-cols-7 gap-4">
            <div
                v-for="avatar in AVATARS"
                :key="avatar"
                @click="selectedAvatar = avatar"
                class="cursor-pointer transition-all rounded-full aspect-square flex items-center justify-center"
                :class="selectedAvatar === avatar
          ? 'ring-4 ring-primary ring-offset-2 ring-offset-base-100 opacity-100 scale-105'
          : 'opacity-60 hover:opacity-100 hover:scale-105'"
            >
              <div class="avatar w-full h-full">
                <div class="w-full rounded-full">
                  <img :src="avatar" :alt="avatar" class="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card-actions justify-end">
          <button
              type="button"
              @click="router.back()"
              class="btn btn-ghost"
          >
            Cancel
          </button>
          <button
              type="submit"
              class="btn btn-primary"
              :disabled="creating"
          >
            <span v-if="creating" class="loading loading-spinner"></span>
            <span v-else>Create Author</span>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>