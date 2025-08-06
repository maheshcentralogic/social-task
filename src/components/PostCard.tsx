import {
    Paper,
    Typography,
    IconButton,
    Box,
    Divider,
    Tooltip,
    Button,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCommentsByPost, selectCommentsByPost } from '../features/comments/commentsSlice';
import type { Post } from '../types';
import type { AppDispatch, RootState } from '../store/store';
import Comment from './Comment';
import Loader from './Loader';
import { Delete, Edit } from '@mui/icons-material';

interface PostCardProps {
    post: Post;
    onEdit: (post: Post) => void;
    onDelete: (post: Post) => void;
}

const MAX_BODY_LENGTH = 100;

const PostCard = ({ post, onEdit, onDelete }: PostCardProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const [expanded, setExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);

    const comments = useSelector((state: RootState) =>
        selectCommentsByPost(state, post.id)
    );
    const loading = useSelector((state: RootState) => state.comments.loading);

    const handleToggleComments = () => {
        if (!showComments && !loading) {
            dispatch(fetchCommentsByPost(post.id));
        }
        setShowComments(prev => !prev);
    };

    const isLongBody = post.body.length > MAX_BODY_LENGTH;
    const displayedBody = expanded ? post.body : post.body.slice(0, MAX_BODY_LENGTH);

    return (
        <Paper
            sx={{
                p: 3,
                mb: 3,
                borderRadius: 4,
                boxShadow: 3,
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: 6 },
                backgroundColor: '#fafafa',
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#555' }}>
                    @{post.userId}
                </Typography>
                <Box>
                    <Tooltip title="Edit Post">
                        <IconButton size="large" onClick={() => onEdit(post)}>
                            <Edit fontSize='small' />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Post">
                        <IconButton size="large" onClick={() => onDelete(post)}>
                            <Delete fontSize='small' color='warning' />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {post.title}
            </Typography>

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    whiteSpace: 'pre-wrap',
                    display: 'block',
                    wordBreak: 'break-word',
                    mt: 1
                }}
            >
                {displayedBody}
                {isLongBody && !expanded && '...'}
                {isLongBody && (
                    <Button
                        size="small"
                        onClick={() => setExpanded(!expanded)}
                        sx={{
                            p: 0,
                            textTransform: 'none',
                            fontWeight: 500,
                            minWidth: 'fit-content',
                        }}
                    >
                        {expanded ? ' Show less' : ' Show more'}
                    </Button>
                )}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Like">
                    <IconButton><FavoriteBorderIcon /></IconButton>
                </Tooltip>
                <Tooltip title="Comment">
                    <IconButton onClick={handleToggleComments}>
                        <ChatBubbleOutlineIcon />
                    </IconButton>
                </Tooltip>
            </Box>

            {showComments && (
                <Box sx={{ mt: 2 }}>
                    {loading ? (
                        <Loader />
                    ) : (
                        comments.map(comment => (
                            <Comment
                                key={comment.id}
                                name={comment.name}
                                email={comment.email}
                                body={comment.body}
                            />
                        ))
                    )}
                </Box>
            )}
        </Paper>
    );
};

export default PostCard;