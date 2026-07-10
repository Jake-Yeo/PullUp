let idTokenFetcher = null;

const API_URL = import.meta.env.VITE_API_URL;

export const setIdTokenGetter = (getIdTokenClaims) => {
    idTokenFetcher = getIdTokenClaims;
};

export const secureFetch = async (url, options = {}) => {
    const config = { ...options };
    config.headers = { ...config.headers };

    if (idTokenFetcher && typeof url === "string" && url.startsWith(API_URL)) {
        try {
            const claims = await idTokenFetcher();
            const token = claims?.__raw;
            if (token) {
                config.headers["Authorization"] = `Bearer ${token}`;
            }
        } catch (e) {
            console.warn("Could not retrieve ID token for request", e);
        }
    }

    return fetch(url, config);
};