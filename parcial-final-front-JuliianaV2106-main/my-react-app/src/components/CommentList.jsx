import { Box, Divider, Paper, Typography, CircularProgress, Alert } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useEffect, useState } from "react";
import { postsAPI } from "../utils/api";
import CommentCard from "./CommentCard";

function CommentList({ postId }) {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchComments = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await postsAPI.getComments(postId);
            setComments(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Error al cargar los comentarios"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (postId) {
            fetchComments();
        }
    }, [postId]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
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

    return (
        <Paper
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                paddingY: 2,
                borderRadius: 3,
                boxShadow: 3,
                paddingX: 2,
                width: "100%",
                maxWidth: 600,
                marginBottom: 2
            }}
        >
            <Typography variant="h6" gutterBottom>
                Comentarios
            </Typography>
            {comments && comments.length > 0 ? (
                comments.map((comment, index) => (
                    <Box key={comment.id || index} sx={{ width: "100%" }}>
                        <CommentCard comment={comment} />
                        {index < comments.length - 1 && (
                            <Divider sx={{ width: "100%", bgcolor: grey[200] }} />
                        )}
                    </Box>
                ))
            ) : (
                <Paper
                    sx={{
                        width: "100%",
                        padding: 2,
                        borderRadius: 2,
                        boxShadow: 1,
                        textAlign: "center"
                    }}
                >
                    <Typography variant="body2" color="textSecondary">
                        No hay comentarios todavía.
                    </Typography>
                </Paper>
            )}
        </Paper>
    );
}

export default CommentList;
