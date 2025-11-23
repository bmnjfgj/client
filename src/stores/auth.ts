import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
    const isLoggedIn = ref<boolean>(false);

    function loadFromStorage(): void {
        const stored = localStorage.getItem('isLoggedIn');
        if (stored) {
            isLoggedIn.value = JSON.parse(stored);
        }
    }

    function setLoggedIn(value: boolean): void {
        isLoggedIn.value = value;
        localStorage.setItem('isLoggedIn', JSON.stringify(value));
    }

    loadFromStorage();

    return {
        isLoggedIn,
        setLoggedIn
    };
});