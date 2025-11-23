<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import PostCard from '../components/PostCard.vue';
import { Author, Post, PostType } from '../types';
import * as authorApi from '../controllers/author.api';
import axios from '../api/axios';

const route = useRoute();
const author = ref<Author | null>(null);
const posts = ref<Post[]>([]);
const loading = ref<boolean>(true);

const totalPosts = computed(() => posts.value.length);

const postsByType = computed(() => {
  const counts: Record<PostType, number> = {
    [PostType.Games]: 0,
    [PostType.Sports]: 0,
    [PostType.Study]: 0,
    [PostType.Life]: 0,
    [PostType.Music]: 0
  };

  posts.value.forEach(post => {
    counts[post.type]++;
  });

  return counts;
});

onMounted(async () => {
  const authorId = route.params.id as string;

  try {
    const [authorsResponse, postsResponse] = await Promise.all([
      axios.get('/authors'),
      authorApi.getPosts(authorId)
    ]);

    if (authorsResponse.data.success && authorsResponse.data.data) {
      const authors = authorsResponse.data.data as Author[];
      author.value = authors.find(a => a.id === authorId) || null;
    }

    if (postsResponse.success && postsResponse.data) {
      posts.value = postsResponse.data.sort((a, b) => b.createdAt - a.createdAt);
    }
  } catch (error) {
    console.error('Failed to fetch author data:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="loading" class="flex justify-center">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="!author" class="alert alert-error">
      <span>Author not found</span>
    </div>

    <div v-else>
      <div class="card bg-base-100 shadow-xl mb-8">
        <div class="card-body">
          <div class="flex items-center gap-6">
            <div class="avatar">
              <div class="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img :src="author.avatar" :alt="author.name" />
              </div>
            </div>
            <div class="flex-1">
              <h1 class="text-4xl font-bold mb-2">{{ author.name }}</h1>
              <div class="stats stats-horizontal shadow">
                <div class="stat">
                  <div class="stat-title">Total Posts</div>
                  <div class="stat-value text-primary">{{ totalPosts }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div v-for="(count, type) in postsByType" :key="type" class="stat bg-base-200 rounded-lg">
              <div class="stat-title">{{ type }}</div>
              <div class="stat-value text-2xl">{{ count }}</div>
            </div>
          </div>
        </div>
      </div>

      <h2 class="text-3xl font-bold mb-6">Posts by {{ author.name }}</h2>

      <div v-if="posts.length === 0" class="text-center py-12">
        <p class="text-xl text-base-content/60">No posts yet</p>
      </div>

      <div v-else class="grid gap-6">
        <PostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
    </div>
  </div>
</template>