import { Box, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import UserCard from "../components/UserCard";
import NewPost from "../components/NewPost";
import PostList from "../components/PostList";

function Feed() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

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

    const handlePostCreated = () => {
        window.location.reload();
    };

    if (!user) {
        return null;
    }

    const fullName = `${user.firstName} ${user.lastName}`;

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Feed
            </Typography>
            
            <Box sx={{ mb: 3 }}>
                <UserCard name={fullName} username={user.username} />
            </Box>

            <Box sx={{ mb: 3 }}>
                <NewPost name={fullName} onPostCreated={handlePostCreated} />
            </Box>

            <Box>
                <PostList />
            </Box>
        </Container>
    );
}

export default Feed;
