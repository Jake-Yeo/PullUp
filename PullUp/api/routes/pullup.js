import express from 'express';
import {
        createInvitation,
        createPullup,
        deletePullup,
        getInvitees,
        getPullup,
        getRsvps,
        removeInvitations,
        updateInvitationRsvp,
        updatePullup
} from '../controllers/pullupController.js';
import { validatePullupOwnership, validatePullupId, validatePullupExists, validateInvitationId, validateToken } from '../middleware/validators.js';

const router = express.Router();

/** 
 * Pullup Endpoints 
 **/

router.use(
        ['/:pullup_id'],
        [validateToken, validatePullupId, validatePullupExists]
)

router.use(
        ['/:pullup_id/invitations/:invitation_id'],
        [validateInvitationId]
)

// POST /pullups - Create a new pullup
router.post("/", createPullup);

// GET /pullups/:pullup_id - Get a specific pullup
router.get("/:pullup_id", getPullup);

// DELETE /pullups/:pullup_id - Delete a pullup
router.delete("/:pullup_id", validatePullupOwnership, deletePullup);

// PATCH /pullups/:pullup_id - Update a pullup
router.patch("/:pullup_id", validatePullupOwnership, updatePullup);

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

// POST /pullups/:pullup_id/invitations - Create new invitations. See createInvitation for more details 
router.post("/:pullup_id/invitations", createInvitation);

// PATCH /pullups/:pullup_id/invitations - Remove invitations from a pullup
router.patch("/:pullup_id/invitations", removeInvitations);

// PATCH /pullups/:pullup_id/invitations/:invitation_id - Update RSVP status for an invitation
router.patch("/:pullup_id/invitations/:invitation_id", updateInvitationRsvp);

export default router;