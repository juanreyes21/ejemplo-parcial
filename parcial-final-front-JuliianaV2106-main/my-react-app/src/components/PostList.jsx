import { Box, CircularProgress, Alert, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { postsAPI } from "../utils/api";
import PostCard from "./PostCard";

function PostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchPosts = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await postsAPI.getAll();
            setPosts(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Error al cargar los posts"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error" sx={{ mt: 2 }}>
                {error}
            </Alert>
        );
    }

    if (posts.length === 0) {
        return (
            <Typography variant="body1" sx={{ mt: 4, textAlign: "center" }}>
                No hay posts todavía. ¡Sé el primero en publicar!
            </Typography>
        );
    }

    return (
        <Box sx={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </Box>
    );
}

export default PostList;
