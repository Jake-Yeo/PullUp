import express from 'express';
import {createPullup, getPullup, deletePullup, updatePullup, getRsvps, getInvitees, createInvitation} from '../controllers/pullupController.js';

const router = express.Router();

/** 
 * Pullup Endpoints 
 **/ 

// POST /pullups - Create a new pullup
router.post("/", createPullup);

// GET /pullups/:pullup_id - Get a specific pullup
router.get("/:pullup_id", getPullup);

// DELETE /pullups/:pullup_id - Delete a pullup
router.delete("/:pullup_id", deletePullup);

// PATCH /pullups/:pullup_id - Update a pullup
router.patch("/:pullup_id", updatePullup);

/** 
 * RSVP Endpoints 
 **/ 

// GET /pullups/:pullup_id/rsvps - List all RSVPs for a pullup
router.get("/:pullup_id/rsvps", getRsvps);

/** 
 * Invitation Endpoints
 **/ 

// GET /pullups/:pullup_id/invitations - List all invitations for a pullup
router.get("/:pullup_id/invitations", getInvitees);

// POST /pullups/:pullup_id/invitations. See createInvitation for more details 
router.post("/:pullup_id/invitations", createInvitation);

// DELETE /pullups/:pullup_id/invitations/:invitation_id - Delete an invitation (Uninvite an invitee pretty much)... TODO: Change this to an arbitrary amount of invitations
router.delete("/:pullup_id/invitations/:invitation_id", (req, res) => {
    return; // TODO
});

// PATCH /pullups/:pullup_id/invitations/:invitation_id - Update a particular invitation
router.patch("/:pullup_id/invitations/:invitation_id", (req, res) => {
    return; // TODO
});

export default router;