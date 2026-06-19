export const API_URL = 'http://localhost:4000/users';

export const createUser = async (name, email, age) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, age }),
    });
    if (!response.ok) throw new Error("Failed to create user");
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
    if (!response.ok) throw new Error("Failed to update user");
    return response.json();
};

export const getUser = async (userId) => {
    const response = await fetch(`${API_URL}/${userId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error("Failed to get user");
    return response.json();
};

export const deleteUser = async (userId) => {
    const response = await fetch(`${API_URL}/${userId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error("Failed to delete user");
    return response.json();
};