import {
    Box,
    Typography,
    Paper,
    Divider,
    Avatar,
    Button,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, getUserById } from '../features/users/usersSlice';
import type { AppDispatch, RootState } from '../store/store';
import GoogleMap from '../components/GoogleMap';
import Loader from '../components/Loader';

const UserProfile = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const user = useSelector((state: RootState) =>
        id ? getUserById(state, parseInt(id)) : undefined
    );
    const loading = useSelector((state: RootState) => state.users.loading);

    useEffect(() => {
        if (!user) dispatch(fetchUsers());
    }, [dispatch, user]);

    if (loading || !user) {
        return <Box sx={{ mt: 20 }}>
            <Loader />
        </Box>
    }

    return (
        <Box sx={{ p: 3, maxWidth: '800px', mx: 'auto' }}>
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate(-1)}
                sx={{ mb: 2 }}
            >
                Back
            </Button>

            <Paper
                sx={{
                    p: 3,
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 3,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                }}
            >
                <Avatar sx={{ width: 64, height: 64 }}>
                    {user.name.charAt(0)}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {user.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        @{user.username} &nbsp;|&nbsp; ID: {user.id}
                    </Typography>
                </Box>
                <Button
                    onClick={() => navigate('posts')}
                >
                    Show posts
                </Button>
            </Paper>

            <Paper
                sx={{
                    p: 3,
                    borderRadius: 3,
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: 3,
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                            Contact Info
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Email</Typography>
                        <Typography variant="body1" sx={{ mb: 1 }}>{user.email}</Typography>
                        <Typography variant="body2" color="text.secondary">Phone</Typography>
                        <Typography variant="body1" sx={{ mb: 1 }}>{user.phone}</Typography>
                        <Typography variant="body2" color="text.secondary">Website</Typography>
                        <Typography variant="body1" sx={{ mb: 1 }}>
                            <a
                                href={`https://${user.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#1976d2', textDecoration: 'none' }}
                            >
                                {user.website}
                            </a>
                        </Typography>
                    </Box>

                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                            Address
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                            {user.address.street}, {user.address.suite}<br />
                            {user.address.city}, {user.address.zipcode}
                        </Typography>
                        <GoogleMap lat={"18.520761"} lng={"73.855411"} />
                    </Box>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                        Company
                    </Typography>
                    <Typography variant="body1">{user.company.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {user.company.catchPhrase}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {user.company.bs}
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );
};

export default UserProfile;