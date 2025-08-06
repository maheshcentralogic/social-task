import { Box, CircularProgress } from '@mui/material';

const Loader = () => (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress size={28} />
    </Box>
);

export default Loader;