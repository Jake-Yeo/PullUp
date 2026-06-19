const API_BASE_URL = "http://localhost:4000";

const handleResponse = async (response) => {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = data && data.error ? data.error : response.statusText;
    throw new Error(message || "API request failed");
  }

  return data;
};

export const getFriends = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/friends`);
  return handleResponse(response);
};

export const sendFriendRequest = async (userId, friendId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/friends/${friendId}`, {
    method: "POST",
  });
  return handleResponse(response);
};

export const removeFriend = async (userId, friendId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/friends/${friendId}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};

export const getIncomingFriendRequests = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/friend_requests?type=incoming`);
  return handleResponse(response);
};

export const handleFriendRequest = async (userId, requestId, action) => {
  const options = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (action) {
    options.body = JSON.stringify({ action });
  }

  const response = await fetch(
    `${API_BASE_URL}/users/${userId}/friend_requests/${requestId}`,
    options
  );

  return handleResponse(response);
};

