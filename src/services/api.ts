import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    }
});

api.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.message || "Error de conexión";
        alert(message);
        return Promise.reject(error);
    }
);

export default api;