import { Box, Container, Typography, CircularProgress, Alert, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import UserCard from "../components/UserCard";
import PostCard from "../components/PostCard";
import NewComment from "../components/NewComment";
import CommentList from "../components/CommentList";
import { postsAPI } from "../utils/api";

function PostDetail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userStr = localStorage.getItem("user");
        
        if (!token) {
            navigate("/login");
            return;
        }

        if (userStr) {
            try {
                const userData = JSON.parse(userStr);
                setUser(userData);
            } catch (e) {
                console.error("Error parsing user data:", e);
                navigate("/login");
            }
        }
    }, [navigate]);

    const fetchPost = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await postsAPI.getById(id);
            setPost(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Error al cargar el post"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchPost();
        }
    }, [id]);

    const handleCommentCreated = () => {
        fetchPost();
    };

    if (!user) {
        return null;
    }

    const fullName = `${user.firstName} ${user.lastName}`;

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Button onClick={() => navigate("/feed")} sx={{ mb: 2 }}>
                ← Volver al Feed
            </Button>

            <Typography variant="h4" component="h1" gutterBottom>
                Detalle del Post
            </Typography>
            
            <Box sx={{ mb: 3 }}>
                <UserCard name={fullName} username={user.username} />
            </Box>

            {loading && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                    {error}
                </Alert>
            )}

            {post && !loading && !error && (
                <>
                    <Box sx={{ mb: 3 }}>
                        <PostCard post={post} />
                    </Box>

                    <Box sx={{ mb: 3 }}>
                        <NewComment 
                            postId={post.id} 
                            name={fullName} 
                            onCommentCreated={handleCommentCreated} 
                        />
                    </Box>

                    <Box>
                        <CommentList postId={post.id} />
                    </Box>
                </>
            )}
        </Container>
    );
}

export default PostDetail;
