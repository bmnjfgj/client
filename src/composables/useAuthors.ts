import { ref } from 'vue';
import { Author } from '../types';
import * as authorApi from '../controllers/author.api';
import { ToastService } from '../services/ToastService';

export function useAuthors() {
    const authors = ref<Author[]>([]);
    const loading = ref<boolean>(false);
    const creating = ref<boolean>(false);

    async function fetchAuthors(): Promise<void> {
        loading.value = true;
        try {
            const response = await authorApi.getAll();
            if (response.success && response.data) {
                authors.value = response.data;
            }
        } catch (error) {
            console.error('Failed to fetch authors:', error);
        } finally {
            loading.value = false;
        }
    }

    async function createAuthor(name: string, avatar: string): Promise<Author | null> {
        creating.value = true;
        try {
            const response = await authorApi.create(name, avatar);
            if (response.success && response.data) {
                authors.value.push(response.data);
                ToastService.success(response.message || 'Author created successfully');
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Failed to create author:', error);
            return null;
        } finally {
            creating.value = false;
        }
    }

    return {
        authors,
        loading,
        creating,
        fetchAuthors,
        createAuthor
    };
}