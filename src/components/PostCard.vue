<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { Post, Author, POST_COLORS } from '../types';
import axios from '../api/axios';

const props = defineProps<{ post: Post }>();

const author = ref<Author | null>(null);
const loading = ref<boolean>(true);

onMounted(async () => {
  try {
    const response = await axios.get(`/authors`);
    if (response.data.success && response.data.data) {
      const authors = response.data.data as Author[];
      author.value = authors.find(a => a.id === props.post.authorId) || null;
    }
  } catch (error) {
    console.error('Failed to fetch author:', error);
  } finally {
    loading.value = false;
  }
});

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
</script>

<template>
  <div class="card bg-base-100 shadow-xl transition-all hover:shadow-2xl">
    <div class="card-body">
      <div class="flex items-center gap-3 mb-3">
        <div v-if="loading" class="skeleton w-12 h-12 rounded-full"></div>
        <RouterLink
            v-else-if="author"
            :to="`/author/${author.id}`"
            class="avatar"
        >
          <div class="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img :src="author.avatar" :alt="author.name" />
          </div>
        </RouterLink>
        <div class="flex-1">
          <div v-if="loading" class="skeleton h-4 w-24"></div>
          <RouterLink
              v-else-if="author"
              :to="`/author/${author.id}`"
              class="font-bold hover:underline"
          >
            {{ author.name }}
          </RouterLink>
          <div class="text-xs text-base-content/60">{{ formatDate(post.createdAt) }}</div>
        </div>
        <div class="badge" :class="POST_COLORS[post.type]">{{ post.type }}</div>
      </div>

      <h2 class="card-title">{{ post.title }}</h2>
      <p class="text-base-content/80">{{ post.body }}</p>
    </div>
  </div>
</template>