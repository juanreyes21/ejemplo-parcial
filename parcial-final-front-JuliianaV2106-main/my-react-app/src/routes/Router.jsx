import { createBrowserRouter, Navigate } from "react-router";

import Login from "../pages/Login";
import Feed from "../pages/Feed";
import PostDetail from "../pages/PostDetail";

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const router = createBrowserRouter([
    {
        path: "/login",
        Component: Login,
    },
    {
        path: "/feed",
        element: (
            <ProtectedRoute>
                <Feed />
            </ProtectedRoute>
        ),
    },
    {
        path: "/posts/:id",
        element: (
            <ProtectedRoute>
                <PostDetail />
            </ProtectedRoute>
        ),
    },
    {
        path: "/",
        element: <Navigate to="/feed" replace />,
    },
], { basename: "/compu2/front" });

export default router;