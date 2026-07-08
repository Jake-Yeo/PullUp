export const API_URL = import.meta.env.VITE_API_URL;

const handleError = async (response, backupResponse) => {
    try {
        const data = await response.json();
        throw new Error(data.error || backupResponse);
    } catch (e) {
        throw new Error(e.message || backupResponse);
    }
};

export const createPullup = async (title, pullupDate, allowPlusOnes, description, lat, lng, creator, invitees) => {
    const location = { lat, lng };
    const response = await fetch(`${API_URL}/pullups`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, pullupDate, allowPlusOnes, description, location, creator, invitees }),
    });
    if (!response.ok) await handleError(response, "Failed to create pullup");
    return response.json();
};

export const getPullup = async (pullupId) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get pullup");
    return response.json();
};

export const updatePullup = async (pullupId, title, pullupDate, allowPlusOnes, description, lat, lng) => {
    const location = { lat, lng };
    const response = await fetch(`${API_URL}/pullups/${pullupId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, pullupDate, allowPlusOnes, description, location }),
    });
    if (!response.ok) await handleError(response, "Failed to update pullup");
    return response.json();
};

export const deletePullup = async (pullupId) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to delete pullup");
    return response.json();
};

export const getRsvps = async (pullupId) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}/rsvps`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get RSVPs");
    return response.json();
};

export const getInvitees = async (pullupId) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}/invitations`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) await handleError(response, "Failed to get invitees");
    return response.json();
};

export const createInvitation = async (pullupId, inviteeIds) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}/invitations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ invitee_ids: inviteeIds }),
    });
    if (!response.ok) await handleError(response, "Failed to create invitation");
    return response.json();
};

export const removeInvitations = async (pullupId, userIds) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}/invitations`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_ids: userIds }),
    });
    if (!response.ok) await handleError(response, "Failed to remove invitations");
    return response.json();
};

export const updateInvitations = async (pullupId, originalInviteeIds, updatedInviteeIds) => {
    const addedInvitees = updatedInviteeIds.filter((id) => !originalInviteeIds.includes(id))
    const removedInvitees = originalInviteeIds.filter((id) => !updatedInviteeIds.includes(id))

    if (addedInvitees.length > 0) {
        await createInvitation(pullupId, addedInvitees)
    }
    if (removedInvitees.length > 0) {
        await removeInvitations(pullupId, removedInvitees)
    }
}

export const updateInvitationRsvp = async (pullupId, invitationId, rsvp) => {
    const response = await fetch(`${API_URL}/pullups/${pullupId}/invitations/${invitationId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ rsvp }),
    });
    if (!response.ok) await handleError(response, "Failed to update RSVP");
    return response.json();
};
