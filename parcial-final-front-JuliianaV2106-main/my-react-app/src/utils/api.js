import axios from "axios";

const API_BASE_URL = "http://192.168.131.104:8080/post-manager";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor para agregar el token JWT a todas las peticiones
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: (username, password) =>
        api.post("/auth/login", { username, password }),
};

// Posts API
export const postsAPI = {
    getAll: () => api.get("/posts"),
    getById: (id) => api.get(`/posts/${id}`),
    create: (content) => api.post("/posts", { content }),
    update: (id, content) => api.put(`/posts`, { id, content }),
    delete: (id) => api.delete(`/posts/${id}`),
    getComments: (postId) => api.get(`/posts/${postId}/comments`),
    addComment: (postId, content) =>
        api.post(`/posts/${postId}/comments`, { content }),
};

export default api;
