import axios from "axios";

const api = axios.create({
    baseURL: "https://word-api-pied.vercel.app/",
});

export default api;