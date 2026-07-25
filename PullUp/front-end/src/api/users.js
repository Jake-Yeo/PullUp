import { secureFetch } from "./secureFetch";

export const API_URL = import.meta.env.VITE_API_URL;

const handleError = async (response, backupResponse) => {
    try {
        const data = await response.json();
        throw new Error(data.error || backupResponse);
    } catch (e) {
        throw new Error(e.message || backupResponse);
    }
};

export const createUser = async (name, username, email, age) => {
    const response = await secureFetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, username, email, age }),
    });
    if (!response.ok) await handleError(response, "Failed to create user");
    return response.json();
};

export const updateUser = async (userId, name, username) => {
    const response = await secureFetch(`${API_URL}/users/${userId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, username }),
    });
    if (!response.ok) await handleError(response, "Failed to update user");
    return response.json();
};

export const getUser = async (userId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get user");
    return response.json();
};

export const getUserViaAuthId = async (authId) => {
    const response = await secureFetch(`${API_URL}/users/auth/${authId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (response.status === 404) {
        return response.json();
    }

    if (!response.ok) {
        await handleError(response, "Failed to get user");
    }

    return response.json();
};

export const doesAuthIdExist = async (authId) => {
    const response = await secureFetch(`${API_URL}/users/exists/auth/${authId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        await handleError(response, "Failed to check if auth ID exists");
    }

    return response.json(); // Returns { exists: true } or { exists: false }
};

export const doesUsernameExist = async (username) => {
    const response = await secureFetch(`${API_URL}/users/exists/username/${encodeURIComponent(username)}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        await handleError(response, "Failed to check if username exists");
    }

    return response.json(); // Returns { exists: true } or { exists: false }
};

export const doesUserIdExist = async (userId) => {
    const response = await secureFetch(`${API_URL}/users/exists/id/${userId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        await handleError(response, "Failed to check if user ID exists");
    }

    return response.json(); // Returns { exists: true } or { exists: false }
};

export const deleteUser = async (userId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to delete user");
    return response.json();
};