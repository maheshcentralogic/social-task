import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { User } from '../../types';
import type { RootState } from '../../store/store';

interface UsersState {
    data: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UsersState = {
    data: [],
    loading: false,
    error: null
};

export const fetchUsers = createAsyncThunk<User[]>('users/fetchUsers', async () => {
    const res = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
    return res.data;
});

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchUsers.pending, state => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch users';
            });
    }
});

export const selectAllUsers = (state: RootState) => state.users.data;

export const getUserById = (state: RootState, id: number) =>
    state.users.data.find(user => user.id === id);

export default usersSlice.reducer;