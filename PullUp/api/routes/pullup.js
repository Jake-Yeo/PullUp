const express = require('express');
const router = express.Router();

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

module.exports = router;