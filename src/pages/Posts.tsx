import {
    Box,
    Button,
    Stack,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsByUser, selectPostsByUser } from '../features/posts/postsSlice';
import type { AppDispatch, RootState } from '../store/store';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import PostModal from '../components/modals/PostModal';
import axios from 'axios';
import type { Post } from '../types';

const config = {
    headers: {
        'Content-Type': 'application/json',
    },
}

const Posts = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const userId = id ? parseInt(id) : 0;
    const posts = useSelector((state: RootState) => selectPostsByUser(state, userId));
    const loading = useSelector((state: RootState) => state.posts.loading);

    const [openModal, setOpenModal] = useState(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);

    useEffect(() => {
        dispatch(fetchPostsByUser(userId));
    }, [dispatch, userId]);

    const handleCreatePost = async (newPost: { title: string; body: string }, resetForm: () => void) => {
        try {
            await axios.post(
                'https://jsonplaceholder.typicode.com/posts', { ...newPost, userId }, config);
            resetForm();
            setOpenModal(false);
            dispatch(fetchPostsByUser(userId));
        } catch (err: any) {
            console.error(err);
        }
    };

    const handleEditPost = async (
        updatedPost: { title: string; body: string },
        resetForm: () => void
    ) => {
        if (!editingPost) return;

        try {
            await axios.put(
                `https://jsonplaceholder.typicode.com/posts/${editingPost.id}`,
                {
                    ...editingPost,
                    ...updatedPost,
                },
                config
            );
            resetForm();
            setEditingPost(null);
            setOpenModal(false);
            dispatch(fetchPostsByUser(userId));
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditClick = (post: Post) => {
        setEditingPost(post);
        setOpenModal(true);
    };

    const handleDeletePost = async (deletingPost: Post) => {
        if (!deletingPost) return;

        const isConfirmed = window.confirm("Are you sure you want to delete this post?");
        if (!isConfirmed) return;

        try {
            await axios.delete(`https://jsonplaceholder.typicode.com/posts/${deletingPost.id}`);
            dispatch(fetchPostsByUser(userId));
        } catch (err: any) {
            console.error(err);
        }
    };

    if (loading) {
        return (
            <Box sx={{ mt: 20 }}>
                <Loader />
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3, maxWidth: '800px', mx: 'auto' }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                >
                    Back
                </Button>
                <Button variant="contained" onClick={() => setOpenModal(true)}>
                    Create Post
                </Button>
            </Stack>

            <PostModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setEditingPost(null);
                }}
                onSubmit={editingPost ? handleEditPost : handleCreatePost}
                initialValues={
                    editingPost
                        ? { title: editingPost.title, body: editingPost.body, userId: editingPost.userId }
                        : { title: '', body: '', userId }
                }
            />

            {posts.map(post => (
                <PostCard key={post.id} post={post} onEdit={handleEditClick} onDelete={handleDeletePost} />
            ))}
        </Box>
    );
};

export default Posts;