import { reactive } from 'vue';

interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

interface ToastState {
    toasts: Toast[];
}

const state = reactive<ToastState>({
    toasts: []
});

let toastId = 0;

function addToast(message: string, type: 'success' | 'error' | 'info'): void {
    const id = toastId++;
    state.toasts.push({ id, message, type });

    setTimeout(() => {
        removeToast(id);
    }, 3000);
}

function removeToast(id: number): void {
    const index = state.toasts.findIndex(t => t.id === id);
    if (index !== -1) {
        state.toasts.splice(index, 1);
    }
}

export const ToastService = {
    state,
    success: (message: string) => addToast(message, 'success'),
    error: (message: string) => addToast(message, 'error'),
    info: (message: string) => addToast(message, 'info'),
    remove: removeToast
};