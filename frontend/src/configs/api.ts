function resolveApiUrl(): string {
    const fromENV = import.meta.env.VITE_API_URL;
    if (typeof fromENV === "string" && fromENV.trim() !== "") {
        return fromENV.trim().replace(/\/$/, "");
    }

    if (import.meta.env.DEV) {
        return "http://127.0.0.1:5000";
    }
    return "";
}
export const APU_URL = resolveApiUrl();