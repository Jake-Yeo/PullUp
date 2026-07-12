import { secureFetch } from "./secureFetch";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const handleResponse = async (response) => {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = data && data.error ? data.error : response.statusText;
    throw new Error(message || "API request failed");
  }

  return data;
};

export const getSocialCircles = async (userId) => {
  const response = await secureFetch(`${API_BASE_URL}/users/${userId}/social_circles`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
  });

  return handleResponse(response);
};

export const createSocialCircle = async (userId, socialCircleData) => {
  const response = await secureFetch(`${API_BASE_URL}/users/${userId}/social_circles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(socialCircleData),
  });

  return handleResponse(response);
};

export const getSocialCircleMembers = async (userId, socialCircleId) => {
  const response = await secureFetch(`${API_BASE_URL}/users/${userId}/social_circles/${socialCircleId}`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
  });

  return handleResponse(response);
};

// updateData expects JSON object with action: "add" || "remove" and member_id: "id"
export const updateSocialCircle = async (userId, socialCircleId, updateData) => {
  const response = await secureFetch(`${API_BASE_URL}/users/${userId}/social_circles/${socialCircleId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(updateData),
  });

  return handleResponse(response);
};

export const deleteSocialCircle = async (userId, socialCircleId) => {
  const response = await secureFetch(`${API_BASE_URL}/users/${userId}/social_circles/${socialCircleId}`, {
    method: "DELETE",
    headers: {
      "Accept": "application/json",
    },
  });

  return handleResponse(response);
};
