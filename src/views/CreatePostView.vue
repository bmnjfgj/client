<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthors } from '../composables/useAuthors';
import { PostType } from '../types';
import * as postApi from '../controllers/post.api';
import { ToastService } from '../services/ToastService';

const router = useRouter();
const { authors, loading: loadingAuthors, fetchAuthors } = useAuthors();

const selectedAuthorId = ref<string>('');
const selectedType = ref<PostType>(PostType.Life);
const title = ref<string>('');
const body = ref<string>('');
const submitting = ref<boolean>(false);

const postTypes = Object.values(PostType);

onMounted(async () => {
  await fetchAuthors();
  if (authors.value.length > 0) {
    selectedAuthorId.value = authors.value[0].id;
  }
});

async function handleSubmit(): Promise<void> {
  if (!selectedAuthorId.value) {
    ToastService.error('Please select an author');
    return;
  }
  if (!title.value.trim() || !body.value.trim()) {
    ToastService.error('Please fill in all fields');
    return;
  }

  submitting.value = true;
  try {
    const response = await postApi.create({
      authorId: selectedAuthorId.value,
      title: title.value,
      body: body.value,
      type: selectedType.value
    });

    if (response.success) {
      ToastService.success(response.message || 'Post created successfully');
      await router.push('/');
    }
  } catch (error) {
    console.error('Failed to create post:', error);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-4xl font-bold mb-8">Create New Post</h1>

    <div v-if="loadingAuthors" class="flex justify-center">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="authors.length === 0" class="alert alert-warning">
      <span>No authors available. Please create an author first.</span>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="card bg-base-100 shadow-xl">
      <div class="card-body space-y-6">
        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Author</span>
          </label>
          <select v-model="selectedAuthorId" class="select select-bordered">
            <option v-for="author in authors" :key="author.id" :value="author.id">
              {{ author.name }}
            </option>
          </select>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Category</span>
          </label>
          <select v-model="selectedType" class="select select-bordered">
            <option v-for="type in postTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Title</span>
          </label>
          <input
              v-model="title"
              type="text"
              placeholder="Enter post title"
              class="input input-bordered"
              required
          />
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Body</span>
          </label>
          <textarea
              v-model="body"
              placeholder="Write your post content..."
              class="textarea textarea-bordered h-32"
              required
          ></textarea>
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
              :disabled="submitting"
          >
            <span v-if="submitting" class="loading loading-spinner"></span>
            <span v-else>Create Post</span>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>