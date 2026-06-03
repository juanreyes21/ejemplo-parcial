import { Box, Button, Paper, TextField, Alert, CircularProgress } from "@mui/material";
import { useState } from "react";
import { postsAPI } from "../utils/api";
import CustomAvatar from "./CustomAvatar";

function NewComment({ postId, name, onCommentCreated }) {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!content.trim()) {
            setError("El contenido no puede estar vacío");
            return;
        }

        setLoading(true);
        setError("");

        try {
            await postsAPI.addComment(postId, content);
            setContent("");
            if (onCommentCreated) {
                onCommentCreated();
            }
        } catch (err) {
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Error al crear el comentario"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper
            sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 2,
                boxShadow: 3,
                width: "100%",
                minWidth: 200,
                maxWidth: 600,
                mb: 2,
            }}
        >
            {error && (
                <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
                    {error}
                </Alert>
            )}
            <form onSubmit={handleSubmit} style={{ width: "100%" }}>
                <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
                    <CustomAvatar name={name} />
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Escribe un comentario..."
                        multiline
                        rows={3}
                        sx={{ m: 2 }}
                        name="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        disabled={loading}
                    />
                </Box>
                <Box sx={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
                    <Button 
                        type="submit" 
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} /> : "Enviar"}
                    </Button>
                </Box>
            </form>
        </Paper>
    );
}

export default NewComment;
