export const secureFetch = async (url, options = {}) => {
    const config = { ...options };
    config.headers = { ...config.headers };

    config.credentials = "include";

    return fetch(url, config);
};
