import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Post } from '../../types';
import type { RootState } from '../../store/store';

interface PostsState {
    data: { [userId: number]: Post[] };
    loading: boolean;
    error: string | null;
}

const initialState: PostsState = {
    data: {},
    loading: false,
    error: null
};

export const fetchPostsByUser = createAsyncThunk<Post[], number>(
    'posts/fetchPostsByUser',
    async (userId) => {
        const res = await axios.get<Post[]>(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        return res.data;
    }
);

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchPostsByUser.pending, state => {
                state.loading = true;
            })
            .addCase(fetchPostsByUser.fulfilled, (state, action) => {
                state.loading = false;
                const userId = action.meta.arg;
                state.data[userId] = action.payload;
            })
            .addCase(fetchPostsByUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch posts';
            });
    }
});

export const selectPostsByUser = (state: RootState, userId: number) =>
    state.posts.data[userId] || [];

export default postsSlice.reducer;