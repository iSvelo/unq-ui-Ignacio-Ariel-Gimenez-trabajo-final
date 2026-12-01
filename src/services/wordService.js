import api from "./api"

export const validateWord = async (word) => {
    try {
        const res = await api.get("/api/validate", { params: { word } });
        return res.data.exists;
    } catch {
        throw new Error("No se pudo validar la palabra. Intenta de nuevo mas tarde.");
    }
};