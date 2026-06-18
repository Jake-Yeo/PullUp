import express from 'express';
import Pullup from '../models/Pullup.js';

const router = express.Router();

/** 
 * Pullup Endpoints 
 **/ 

// POST /pullups - Create a new pullup
router.post("/", async (req, res) => {
    try {
        const { title, allowPlusOnes, description, location, creator } = req.body;
        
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
        
        // Create and save the pullup
        const pullup = new Pullup(pullupData);
        const savedPullup = await pullup.save();
        
        return res.status(201).json({ _id: savedPullup._id });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

// GET /pullups/:pullup_id - Get a specific pullup
router.get("/:pullup_id", (req, res) => {
    return; // TODO
});

// DELETE /pullups/:pullup_id - Delete a pullup
router.delete("/:pullup_id", (req, res) => {
    return; // TODO
});

// PATCH /pullups/:pullup_id - Update a pullup
router.patch("/:pullup_id", (req, res) => {
    return; // TODO
});

/** 
 * RSVP Endpoints 
 **/ 

// GET /pullups/:pullup_id/rsvps - List all RSVPs for a pullup
router.get("/:pullup_id/rsvps", (req, res) => {
    res.send("Stub for pullup rsvps GET endpoint");
});

// POST /pullups/:pullup_id/rsvps - Create a new RSVP
router.post("/:pullup_id/rsvps", (req, res) => {
    return; // TODO
});

// DELETE /pullups/:pullup_id/rsvps/:rsvp_id - Delete an RSVP
router.delete("/:pullup_id/rsvps/:rsvp_id", (req, res) => {
    return; // TODO
});

/** 
 * Invitation Endpoints 
 **/ 

// GET /pullups/:pullup_id/invitations - List all invitations for a pullup
router.get("/:pullup_id/invitations", (req, res) => {
    return; // TODO
});

// POST /pullups/:pullup_id/invitations - Create a new invitation
router.post("/:pullup_id/invitations", (req, res) => {
    return; // TODO
});

// DELETE /pullups/:pullup_id/invitations/:invitation_id - Delete an invitation
router.delete("/:pullup_id/invitations/:invitation_id", (req, res) => {
    return; // TODO
});

export default router;