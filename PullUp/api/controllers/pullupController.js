import {Pullup, Invitee} from '../models/Pullup.js';

/**
 * Create a new pullup
 */
export const createPullup = async (req, res) => {
    try {
        const { title, allowPlusOnes, description, location, creator, invitees } = req.body;
        
        // Validate required fields
        if (!title || allowPlusOnes === undefined || allowPlusOnes === null) {
            return res.status(400).json({ error: "title and allowPlusOnes are required" });
        }
        
        // Prepare the pullup data
        const pullupData = {
            title,
            allowPlusOnes,
            pullupDate: new Date(),
            album: { photos: [] },
        };
        
        // Add optional fields if provided
        if (description !== undefined) pullupData.description = description;
        if (location !== undefined) pullupData.location = location;
        if (creator !== undefined) pullupData.creator = creator;
        if (invitees !== undefined) pullupData.invitees = invitees.map((invitee_id) => {
            const inviteeData = {
                inviteeId: invitee_id
            }
            return new Invitee(inviteeData);
        });
        
        // Create and save the pullup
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
        
        // TODO: This also needs to delete any subresources (e.g. album so we don't have a memory leak kinda situation)
        const deletedPullup = await Pullup.findByIdAndDelete(pullupId);
        
        if (!deletedPullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        return res.status(200).json({ message: "Pullup deleted successfully" });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

/**
 * Update a pullup by ID
 * TODO: This method is only for updating pullup fields. Updating invitees will be handled by a different endpoint.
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
        
        // Check if there are any fields to update. TODO: Is this necessary?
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
 * Create a new invitation for a pullup
 */
export const createInvitation = async (req, res) => {
    try {
        const pullupId = req.params.pullup_id;
        const { invitee_id: inviteeId } = req.body;
        
        // Validate required field
        if (!inviteeId) {
            return res.status(400).json({ error: "invitee_id is required" });
        }
        
        const pullup = await Pullup.findById(pullupId);
        
        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found" });
        }
        
        // Create new invitation object
        const newInvitation = {
            inviteeId: inviteeId,
            rsvp: false
        };
        
        // Push to invitees array
        pullup.invitees.push(newInvitation);
        
        // Save the pullup
        const updatedPullup = await pullup.save();
        
        // Get the _id of the newly created invitation (last element in array)
        const createdInvitation = updatedPullup.invitees[updatedPullup.invitees.length - 1];
        
        return res.status(201).json({ id: createdInvitation._id });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
