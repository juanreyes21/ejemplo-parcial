import { useState } from "react";
import { useNavigate } from "react-router";
import { Box, Button, Container, Paper, TextField, Typography, Alert, CircularProgress } from "@mui/material";
import { authAPI } from "../utils/api";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await authAPI.login(formData.username, formData.password);
            
            if (response.data && response.data.token) {
                localStorage.setItem("token", response.data.token);
                
                if (response.data.user) {
                    localStorage.setItem("user", JSON.stringify(response.data.user));
                }
                
                navigate("/feed");
            } else {
                setError("No se recibió token del servidor");
            }
        } catch (err) {
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Error al iniciar sesión. Verifica tus credenciales."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "100vh",
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        padding: 4,
                        width: "100%",
                        maxWidth: 400,
                        borderRadius: 3,
                    }}
                >
                    <Typography variant="h4" component="h1" gutterBottom align="center">
                        Iniciar Sesión
                    </Typography>
                    
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            margin="normal"
                            required
                            autoFocus
                            disabled={loading}
                        />
                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            margin="normal"
                            required
                            disabled={loading}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2 }}
                            disabled={loading}
                        >
                            {loading ? <CircularProgress size={24} /> : "Iniciar Sesión"}
                        </Button>
                    </form>
                </Paper>
            </Box>
        </Container>
    );
}

export default Login;
