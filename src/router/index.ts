import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import FeedView from '../views/FeedView.vue';
import LoginView from '../views/LoginView.vue';
import CreateAuthorView from '../views/CreateAuthorView.vue';
import CreatePostView from '../views/CreatePostView.vue';
import AuthorProfileView from '../views/AuthorProfileView.vue';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'feed',
        component: FeedView
    },
    {
        path: '/login',
        name: 'login',
        component: LoginView
    },
    {
        path: '/admin/create-author',
        name: 'create-author',
        component: CreateAuthorView,
        meta: { requiresAuth: true }
    },
    {
        path: '/admin/create-post',
        name: 'create-post',
        component: CreatePostView,
        meta: { requiresAuth: true }
    },
    {
        path: '/author/:id',
        name: 'author-profile',
        component: AuthorProfileView
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, _from, next) => {
    const authStore = useAuthStore();

    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        next('/login');
    } else {
        next();
    }
});

export default router;