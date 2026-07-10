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

export const getUserRsvps = async (userId, type) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/rsvps?type=${type}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get RSVPs");
    return response.json();
};

export const updateUserRsvp = async (userId, pullupId, action) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/rsvps/${pullupId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ action }),
    });
    if (!response.ok) await handleError(response, "Failed to update RSVP");
    return response.json();
};
