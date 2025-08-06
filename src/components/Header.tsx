import { AppBar, Toolbar, Typography, Avatar, Box } from '@mui/material';

const user = {
    name: 'Admin',
    avatarUrl: 'https://i.pravatar.cc/40',
};

const Header = () => {
    return (
        <AppBar
            position="fixed"
            sx={{
                height: 48,
                backgroundColor: '#fff',
                borderBottom: '1px solid #ddd',
                boxShadow: 'none',
                color: 'text.primary',
                justifyContent: 'center',
            }}
        >
            <Toolbar
                sx={{
                    height: 48,
                    minHeight: 48,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    px: 2,
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
                    ABC
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="body1" sx={{ mr: 2, fontSize: '0.875rem' }}>
                        {user.name}
                    </Typography>
                    <Avatar alt={user.name} src={user.avatarUrl} sx={{ width: 32, height: 32 }} />
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;