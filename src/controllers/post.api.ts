import axios from '../api/axios';
import { ApiResponse, Post, PostType } from '../types';

export async function getAll(): Promise<ApiResponse<Post[]>> {
    const response = await axios.get<ApiResponse<Post[]>>('/posts');
    return response.data;
}

interface CreatePostData {
    authorId: string;
    title: string;
    body: string;
    type: PostType;
}

export async function create(data: CreatePostData): Promise<ApiResponse<Post>> {
    const response = await axios.post<ApiResponse<Post>>('/posts', data);
    return response.data;
}