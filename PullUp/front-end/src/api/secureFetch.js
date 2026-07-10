let tokenFetcher = null;

const API_URL = import.meta.env.VITE_API_URL;

export const setAuthTokenGetter = (getAccessTokenSilently) => {
    tokenFetcher = getAccessTokenSilently;
};

export const secureFetch = async (url, options = {}) => {
    const config = { ...options };
    config.headers = { ...config.headers };

    if (tokenFetcher && typeof url === "string" && url.startsWith(API_URL)) {
        try {
            const token = await tokenFetcher();
            if (token) {
                config.headers["Authorization"] = `Bearer ${token}`;
            }
        } catch (e) {
            console.warn("Could not retrieve secure token for request", e);
        }
    }

    return fetch(url, config);
};