import { ref, watch } from 'vue';

const STORAGE_KEY = 'microblog-theme';
const themes = ['light', 'dark', 'cyberpunk', 'cupcake', 'retro', 'luxury'];

const currentTheme = ref<string>('dark');

function loadTheme(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && themes.includes(stored)) {
        currentTheme.value = stored;
    }
    applyTheme(currentTheme.value);
}

function applyTheme(theme: string): void {
    document.documentElement.setAttribute('data-theme', theme);
}

function setTheme(theme: string): void {
    if (themes.includes(theme)) {
        currentTheme.value = theme;
        localStorage.setItem(STORAGE_KEY, theme);
        applyTheme(theme);
    }
}

export function useTheme() {
    loadTheme();

    watch(currentTheme, (newTheme) => {
        applyTheme(newTheme);
    });

    return {
        currentTheme,
        themes,
        setTheme
    };
}