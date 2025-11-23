import axios from '../api/axios';
import { ApiResponse, Author, Post } from '../types';

export async function getAll(): Promise<ApiResponse<Author[]>> {
    const response = await axios.get<ApiResponse<Author[]>>('/authors');
    return response.data;
}

export async function create(name: string, avatar: string): Promise<ApiResponse<Author>> {
    const response = await axios.post<ApiResponse<Author>>('/authors', { name, avatar });
    return response.data;
}

export async function getPosts(authorId: string): Promise<ApiResponse<Post[]>> {
    const response = await axios.get<ApiResponse<Post[]>>(`/authors/${authorId}/posts`);
    return response.data;
}