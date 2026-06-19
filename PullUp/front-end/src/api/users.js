export const API_URL = 'http://localhost:4000/users';

const handleError = async (response, backupResponse) => {
    try {
        const data = await response.json();
        throw new Error(data.error || backupResponse);
    } catch (e) {
        throw new Error(e.message || backupResponse);
    }
};

export const createUser = async (name, email, age) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, age }),
    });
    if (!response.ok) await handleError(response, "Failed to create user");
    return response.json();
};

export const updateUser = async (userId, userData) => {
    const response = await fetch(`${API_URL}/${userId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });
    if (!response.ok) await handleError(response, "Failed to update user");
    return response.json();
};

export const getUser = async (userId) => {
    const response = await fetch(`${API_URL}/${userId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get user");
    return response.json();
};

export const deleteUser = async (userId) => {
    const response = await fetch(`${API_URL}/${userId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to delete user");
    return response.json();
};