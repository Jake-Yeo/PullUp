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
