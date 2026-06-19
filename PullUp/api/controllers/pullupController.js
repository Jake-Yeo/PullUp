import { Pullup, Invitee } from '../models/Pullup.js';
import { moderatePullupFields } from '../utils/moderateContent.js';

/**
 * Create a new pullup
 */
export const createPullup = async (req, res) => {
    try {
        const { title, allowPlusOnes, description, location, creator, invitees, pullupDate } = req.body;

        if (!title?.trim() || allowPlusOnes === undefined || allowPlusOnes === null) {
            return res.status(400).json({ error: "title and allowPlusOnes are required" });
        }

        if (!creator) {
            return res.status(400).json({ error: "creator is required" });
        }

        if (!Array.isArray(invitees) || invitees.length === 0) {
            return res.status(400).json({ error: "At least one invitee is required" });
        }

        if (!pullupDate) {
            return res.status(400).json({ error: "pullupDate is required", field: "dateTime" });
        }

        const parsedPullupDate = new Date(pullupDate);
        if (Number.isNaN(parsedPullupDate.getTime())) {
            return res.status(400).json({ error: "pullupDate is invalid", field: "dateTime" });
        }

        const floorNow = new Date();
        floorNow.setSeconds(0, 0);
        if (parsedPullupDate.getTime() < floorNow.getTime()) {
            return res.status(400).json({ error: "Date and time cannot be in the past.", field: "dateTime" });
        }

        const trimmedDescription = description?.trim() ?? '';
        const moderationViolations = moderatePullupFields({
            title: title.trim(),
            description: trimmedDescription,
        });
        if (moderationViolations.length > 0) {
            const violation = moderationViolations[0];
            return res.status(400).json({ error: violation.message, field: violation.field });
        }

        const pullupData = {
            title: title.trim(),
            allowPlusOnes,
            pullupDate: parsedPullupDate,
            description: trimmedDescription,
            creator,
            album: { photos: [] },
            invitees: invitees.map((inviteeId) => new Invitee({ inviteeId })),
        };

        if (location !== undefined) pullupData.location = location;

        const pullup = new Pullup(pullupData);
        const savedPullup = await pullup.save();

        return res.status(201).json({ id: savedPullup._id });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get a specific pullup by ID
 */
export const getPullup = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        return res.status(200).json(pullup);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Delete a pullup by ID
 */
export const deletePullup = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        
        // TODO (Post M2): This also needs to delete any subresources (e.g. photos so we don't have a memory leak kinda situation)
        const pullup = await Pullup.findById(pullupId);

        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }

        const promises = [];
        pullup.invitees.forEach(invitee => {
            promises.push(invitee.deleteOne());
        });

        await Promise.all(promises);
        const deleteResponse = await pullup.deleteOne();
        
        if (deleteResponse.deletedCount === 0) {
            return res.status(500).json({ error: "Failed to delete pullup" });
        }
        
        return res.status(200).json({ message: "Pullup deleted successfully" });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Update a pullup by ID
 * Note: This method is only for updating pullup fields. Updating invitees will be handled by a different endpoint.
 */
export const updatePullup = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        const { title, allowPlusOnes, description, location } = req.body;
        
        // Build update object with only the fields provided
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (allowPlusOnes !== undefined) updateData.allowPlusOnes = allowPlusOnes;
        if (description !== undefined) updateData.description = description;
        if (location !== undefined) updateData.location = location;
        
        // Check if there are any fields to update
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ error: "No valid fields to update" });
        }
        
        const updatedPullup = await Pullup.findByIdAndUpdate(pullupId, updateData, { returnDocument: 'after' });
        
        if (!updatedPullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        return res.status(200).json(updatedPullup);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get RSVPs for a pullup (invitees who have RSVP'd)
 */
export const getRsvps = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Filter invitees with rsvp: true and extract user ObjectIds
        const rsvpUserIds = pullup.invitees
            .filter(invitee => invitee.rsvp === true)
            .map(invitee => invitee.inviteeId);
        
        return res.status(200).json(rsvpUserIds);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Get all invitations for a pullup (all invitees)
 */
export const getInvitees = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Extract all invitee ObjectIds
        const inviteeIds = pullup.invitees.map(invitee => invitee.inviteeId);
        
        return res.status(200).json(inviteeIds);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Create new invitations for a pullup
 * Requires: List of invitees from req.body must not be involved in any existing invitations for this pullup.
 * The frontend is responsible for ensuring this invariant
 */
export const createInvitation = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        const { invitee_ids: inviteeIds } = req.body;
        
        // Validate required field
        if (!inviteeIds || !Array.isArray(inviteeIds) || inviteeIds.length === 0) {
            return res.status(400).json({ error: "invitee_ids array is required and must not be empty" });
        }
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Get existing invitee IDs for this pullup
        const existingInviteeIds = pullup.invitees.map(invitee => invitee.inviteeId.toString());
        
        // Check if any of the new invitees are already invited
        const alreadyInvited = inviteeIds.filter(id => existingInviteeIds.includes(id.toString()));
        
        if (alreadyInvited.length > 0) {
            return res.status(400).json({ 
                error: "One or more invitees are already invited to this pullup",
                alreadyInvited: alreadyInvited
            });
        }
        
        // Create new invitation objects
        const newInvitations = inviteeIds.map(inviteeId => ({
            inviteeId: inviteeId,
            rsvp: false
        }));
        
        // Push all invitations to invitees array
        pullup.invitees.push(...newInvitations); // TODO: I am suspicious that this wouldn't work...
        
        // Save the pullup
        const updatedPullup = await pullup.save();
        
        // Get the _ids of the newly created invitations
        const createdInvitationIds = updatedPullup.invitees
            .slice(-newInvitations.length)
            .map(invitation => ({ id: invitation._id }));
        
        return res.status(201).json(createdInvitationIds);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Remove invitations from a pullup
 * Requires: List of invitee_id's in the request body should all be involved in an invitation. The frontend is responsible for ensuring this invariant.
 */
export const removeInvitations = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        const { user_ids: userIds } = req.body;
        
        // Validate required field
        if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({ error: "user_ids array is required and must not be empty" });
        }
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Convert userIds to strings for comparison
        const userIdsToRemove = userIds.map(id => id.toString());
        
        // Filter out invitees matching the provided user IDs
        const initialCount = pullup.invitees.length;
        pullup.invitees = pullup.invitees.filter(
            invitee => !userIdsToRemove.includes(invitee.inviteeId.toString())
        );
        const removedCount = initialCount - pullup.invitees.length;
        
        // Save the pullup
        const updatedPullup = await pullup.save();
        
        return res.status(200).json({ 
            message: "Invitations removed successfully",
            removedCount: removedCount
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Update RSVP status for an invitation
 */
export const updateInvitationRsvp = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        const invitationId = req.params.invitation_id;
        const { rsvp } = req.body;
        
        // Validate required field
        if (rsvp === undefined || typeof rsvp !== 'boolean') {
            return res.status(400).json({ error: "rsvp field is required" });
        }
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Find the invitation in the invitees array
        const invitation = pullup.invitees.id(invitationId);
        
        if (!invitation) {
            return res.status(404).json({ error: "Invitation not found" });
        }
        
        // Update the rsvp field
        invitation.rsvp = rsvp;
        
        // Save the pullup
        await pullup.save();
        
        return res.status(200).json({ 
            message: "RSVP updated successfully",
            rsvp: invitation.rsvp
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
