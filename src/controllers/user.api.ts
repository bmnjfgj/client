import axios from '../api/axios';
import { ApiResponse, User } from '../types';

export async function login(username: string, password: string): Promise<ApiResponse<User>> {
    const response = await axios.post<ApiResponse<User>>('/login', { username, password });
    return response.data;
}

export async function logout(): Promise<ApiResponse<null>> {
    const response = await axios.post<ApiResponse<null>>('/logout');
    return response.data;
}