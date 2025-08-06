import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Comment } from '../../types';
import type { RootState } from '../../store/store';

interface CommentsState {
    data: { [postId: number]: Comment[] };
    loading: boolean;
    error: string | null;
}

const initialState: CommentsState = {
    data: {},
    loading: false,
    error: null
};

export const fetchCommentsByPost = createAsyncThunk<{ postId: number; comments: Comment[] }, number>(
    'comments/fetchCommentsByPost',
    async (postId) => {
        const res = await axios.get<Comment[]>(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        return { postId, comments: res.data };
    }
);

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchCommentsByPost.pending, state => {
                state.loading = true;
            })
            .addCase(fetchCommentsByPost.fulfilled, (state, action) => {
                state.loading = false;
                state.data[action.payload.postId] = action.payload.comments;
            })
            .addCase(fetchCommentsByPost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch comments';
            });
    }
});

export const selectCommentsByPost = (state: RootState, postId: number) =>
    state.comments.data[postId] || [];

export default commentsSlice.reducer;