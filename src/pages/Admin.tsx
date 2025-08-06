import { Box, Typography } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, selectAllUsers } from '../features/users/usersSlice';
import type { AppDispatch, RootState } from '../store/store';
import Loader from '../components/Loader';
import UsersList from '../components/UserList';

const Admin = () => {
    const dispatch = useDispatch<AppDispatch>();
    const users = useSelector(selectAllUsers);
    const loading = useSelector((state: RootState) => state.users.loading);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    return (
        <Box sx={{ padding: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                All Users
            </Typography>

            {loading ? <Loader /> : <UsersList users={users} />}
        </Box>
    );
};

export default Admin;