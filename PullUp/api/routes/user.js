import express from 'express';
import * as userController from '../controllers/userController.js';
import { validateUserParam, validateSocialCircleParam, validateToken, validateUserOwnership } from '../middleware/validators.js';

const router = express.Router();

/** 
 * User Endpoints 
 **/

// POST /users - Create a new user
router.use("/", [validateToken]);
router.post("/", userController.createUser);

/**
 *  User Auth Endpoints
 */
// GET /users/exists/auth/:auth_id - Check if a user exists by auth_id
router.get("/exists/auth/:auth_id", userController.doesAuthIdExist);

// GET /users/exists/auth/:auth_id - Check if a user exists by username
router.get("/exists/username/:username", userController.doesUsernameExist);

// GET /users/exists/id/:user_id - Check if a user exists by user_id
router.get("/exists/id/:user_id", userController.doesUserIdExist);

// GET /users/auth/:auth_id (must be before /:user_id middleware)
router.get("/auth/:auth_id", userController.getUserByAuthId);

/**
 * Shared middleware for all /:user_id routes
 */
router.use("/:user_id", [validateUserParam, validateUserOwnership]);
router.use("/:user_id/social_circles/:social_circle_id", [validateSocialCircleParam]);

// PATCH /users/:user_id - Update a users information (name, age, email, etc)
router.patch("/:user_id", userController.updateUser);

// GET /users/:user_id - Get all information about user (name, age, email, etc)
router.get("/:user_id", userController.getUser);

// DELETE /users/:user_id - Delete a user
router.delete("/:user_id", userController.deleteUser);

/** 
 * User RSVPs Endpoints 
 **/

// GET /users/:user_id/rsvps - List either pull up the user has been invited to (including rsvps), or pullup the user rsvped to
router.get("/:user_id/rsvps", userController.getUserRsvps);

// PATCH /users/:user_id/rsvps/:pullup_id - User accepts an invitation for a certain pullup
router.patch("/:user_id/rsvps/:pullup_id", userController.updateUserRsvp);

/** 
 * User Social Circle Endpoints 
 **/

// GET /users/:user_id/social_circles - List all social circles for a user
router.get("/:user_id/social_circles", userController.getSocialCircles);

// POST /users/:user_id/social_circles - Create a new social circle for a user
router.post("/:user_id/social_circles", userController.createSocialCircle);

// GET /users/:user_id/social_circles/:social_circle_id - List all friends in a social circle for a certain user
router.get("/:user_id/social_circles/:social_circle_id", userController.getSocialCircleMembers);

// PATCH /users/:user_id/social_circles/:social_circle_id - Update a social circle's members for a user
router.patch("/:user_id/social_circles/:social_circle_id", userController.updateSocialCircle);

// DELETE /users/:user_id/social_circles/:social_circle_id - Delete a users social circle
router.delete("/:user_id/social_circles/:social_circle_id", userController.deleteSocialCircle);

/** 
 * User Friends Endpoints 
 **/

// GET /users/:user_id/friends - List all friends for a user
router.get("/:user_id/friends", userController.getFriends);

// POST /users/:user_id/friends/:friend_username - Send a friend request to a user
router.post("/:user_id/friends/:friend_username", userController.sendFriendRequest);

// DELETE /users/:user_id/friends/:friend_id - Remove a friend
router.delete("/:user_id/friends/:friend_id", userController.removeFriend);

// GET /users/:user_id/friend_requests - user can retrieve their list of incoming and outgoing friend requests
router.get("/:user_id/friend_requests", userController.getFriendRequests);

// GET /users/:user_id/:friend_id/social_circles - user can retrieve the list of social circles that a friend is in
router.get("/:user_id/:friend_id/social_circles", userController.getFriendSocialCircles);

// DELETE /users/:user_id/friend_requests/:request_id - user can accept a friend request, or reject it, they can also rescind any friend request they've sent
router.delete("/:user_id/friend_requests/:request_id", userController.handleFriendRequest);

export default router;

