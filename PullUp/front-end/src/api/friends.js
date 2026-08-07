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

export const getFriends = async (userId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/friends`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get friends");
    return response.json();
};

export const sendFriendRequest = async (userId, friendUsername) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/friends/${friendUsername}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("User not found");
        } else if (response.status === 400) {
            throw new Error("Cannot send a friend request to yourself");
        } else {
            await handleError(response, "Failed to send friend request");
        }
    }
    return response.json();
};

export const removeFriend = async (userId, friendId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/friends/${friendId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to remove friend");
    return response.json();
};

export const getFriendRequests = async (userId, type) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/friend_requests?type=${type}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get friend requests");
    return response.json();
};

export const handleFriendRequest = async (userId, requestId, action) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/friend_requests/${requestId}?action=${action}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to handle friend request");
    return response.json();
};

export const getFriendSocialCircles = async (userId, friendId) => {
    const response = await secureFetch(`${API_URL}/users/${userId}/${friendId}/social_circles`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error('Failed to fetch friend circles');
    return await response.json();
};
