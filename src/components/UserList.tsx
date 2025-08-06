import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import type { User } from '../types';
import DataTable from './Table';

interface UsersListProps {
    users: User[];
}

const UsersList = ({ users }: UsersListProps) => {
    const navigate = useNavigate();

    const columns = [
        {
            key: 'name',
            label: 'Name',
            render: (user: User) => (
                <Typography fontWeight={500}>{user.name}</Typography>
            ),
        },
        { key: 'username', label: 'Username' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        {
            key: 'website',
            label: 'Website',
            render: (user: User) => (
                <a
                    href={`https://${user.website}`}
                    target="_blank"
                    style={{ color: '#1976d2', textDecoration: 'none' }}
                    title={`Visit ${user.website}`}
                >
                    {user.website}
                </a>
            ),
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (user: User) => (
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="View Profile">
                        <IconButton
                            size="small"
                            onClick={() => navigate(`/admin/user/${user.id}`)}
                            sx={{ p: 0.75 }}
                        >
                            <PersonOutlineIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="View Posts">
                        <IconButton
                            size="small"
                            onClick={() => navigate(`/admin/user/${user.id}/posts`)}
                            sx={{ p: 0.75 }}
                        >
                            <ArticleOutlinedIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Box>
            ),
        },
    ];

    return <DataTable<User> data={users} columns={columns} />;
};

export default UsersList;