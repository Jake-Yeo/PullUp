import { secureFetch } from "./secureFetch";

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const handleError = async (response, backupResponse) => {
    try {
        const data = await response.json();
        throw new Error(data.error || backupResponse);
    } catch (e) {
        throw new Error(e.message || backupResponse);
    }
};

export const getSocialCircles = async (userId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/social_circles`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get social circles");
    return response.json();
};

export const createSocialCircle = async (userId, name, circleMembers) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/social_circles`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, circleMembers }),
    });
    if (!response.ok) await handleError(response, "Failed to create social circle");
    return response.json();
};

export const getSocialCircleMembers = async (userId, socialCircleId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/social_circles/${socialCircleId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get social circle members");
    return response.json();
};

export const updateSocialCircle = async (userId, socialCircleId, action, memberId) => {
    const response = await fetch(`${API_URL}/users/${userId}/social_circles/${socialCircleId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ action, member_id: memberId }),
    });
    if (!response.ok) await handleError(response, "Failed to update social circle");
    return response.json();
};

export const deleteSocialCircle = async (userId, socialCircleId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/social_circles/${socialCircleId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to delete social circle");
    return response.json();
};
