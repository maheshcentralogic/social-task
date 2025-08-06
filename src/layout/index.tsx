import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

const Layout = () => {
    return (
        <>
            <Header />
            <Box
                component="main"
                sx={{
                    mt: '48px',
                    width: '100%',
                    height: '100%'
                }}
            >
                <Outlet />
            </Box>
        </>
    );
};

export default Layout;