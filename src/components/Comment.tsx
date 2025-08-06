import { Typography, Tooltip, Box, Divider } from '@mui/material';

interface CommentProps {
    name: string;
    email: string;
    body: string;
}

const Comment = ({ name, email, body }: CommentProps) => {
    return (
        <Box sx={{ mb: 1.5 }}>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    p: 1.5,
                    borderRadius: 3,
                    backgroundColor: '#f9f9f9',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                    <Tooltip title={email}>
                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, mr: 1, cursor: 'pointer' }}
                        >
                            @{name}
                        </Typography>
                    </Tooltip>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: '0.75rem' }}
                    >
                        {email.split('@')[0]}
                    </Typography>
                </Box>

                <Typography
                    variant="body2"
                    sx={{ whiteSpace: 'pre-wrap', color: 'text.primary' }}
                >
                    {body}
                </Typography>
            </Box>

            <Divider sx={{ mt: 1.5 }} />
        </Box>
    );
};

export default Comment;