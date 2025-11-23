<script setup lang="ts">
import { ref, onMounted } from 'vue';
import PostCard from '../components/PostCard.vue';
import { Post } from '../types';
import * as postApi from '../controllers/post.api';

const posts = ref<Post[]>([]);
const loading = ref<boolean>(true);

onMounted(async () => {
  try {
    const response = await postApi.getAll();
    if (response.success && response.data) {
      posts.value = response.data;
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-8">Latest Posts</h1>

    <div v-if="loading" class="flex justify-center">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="posts.length === 0" class="text-center py-12">
      <p class="text-xl text-base-content/60">No posts yet. Be the first to create one!</p>
    </div>

    <div v-else class="grid gap-6">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>
  </div>
</template>