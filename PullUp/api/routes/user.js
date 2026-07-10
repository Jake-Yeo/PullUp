import express from 'express';
import * as userController from '../controllers/userController.js';
import { validateUserParam, validateSocialCircleParam, validateToken } from '../middleware/validators.js';

const router = express.Router();

/** 
 * User Endpoints 
 **/

// POST /users - Create a new user
router.post("/", userController.createUser);

// PATCH /users/:user_id - Update a users information (name, age, email, etc)
router.patch("/:user_id", validateToken, validateUserParam, userController.updateUser);

// GET /users/:user_id - Get all information about user (name, age, email, etc)
router.get("/:user_id", validateToken, validateUserParam, userController.getUser);

// DELETE /users/:user_id - Delete a user
router.delete("/:user_id", validateToken, validateUserParam, userController.deleteUser);

/** 
 * User RSVPs Endpoints 
 **/

// GET /users/:user_id/rsvps - List either pull up the user has been invited to (including rsvps), or pullup the user rsvped to
router.get("/:user_id/rsvps", validateToken, validateUserParam, userController.getUserRsvps);

// PATCH /users/:user_id/rsvps/:pullup_id - User accepts an invitation for a certain pullup
router.patch("/:user_id/rsvps/:pullup_id", validateToken, validateUserParam, userController.updateUserRsvp);

/** 
 * User Social Circle Endpoints 
 **/

// GET /users/:user_id/social_circles - List all social circles for a user
router.get("/:user_id/social_circles", validateToken, validateUserParam, userController.getSocialCircles);

// POST /users/:user_id/social_circles - Create a new social circle for a user
router.post("/:user_id/social_circles", validateToken, validateUserParam, userController.createSocialCircle);

// GET /users/:user_id/social_circles/:social_circle_id - List all friends in a social circle for a certain user
router.get("/:user_id/social_circles/:social_circle_id", validateToken, validateUserParam, validateSocialCircleParam, userController.getSocialCircleMembers);

// PATCH /users/:user_id/social_circles/:social_circle_id - Update a social circle for a user
router.patch("/:user_id/social_circles/:social_circle_id", validateToken, validateUserParam, validateSocialCircleParam, userController.updateSocialCircle);

// DELETE /users/:user_id/social_circles/:social_circle_id - Delete a users social circle
router.delete("/:user_id/social_circles/:social_circle_id", validateToken, validateUserParam, validateSocialCircleParam, userController.deleteSocialCircle);

/** 
 * User Friends Endpoints 
 **/

// GET /users/:user_id/friends - List all friends for a user
router.get("/:user_id/friends", validateToken, validateUserParam, userController.getFriends);

// POST /users/:user_id/friends/:friend_id - Send a friend request to a user
router.post("/:user_id/friends/:friend_id", validateToken, validateUserParam, userController.sendFriendRequest);

// DELETE /users/:user_id/friends/:friend_id - Remove a friend
router.delete("/:user_id/friends/:friend_id", validateToken, validateUserParam, userController.removeFriend);

// GET /users/:user_id/friend_requests - user can retrieve their list of incoming and outgoing friend requests
router.get("/:user_id/friend_requests", validateToken, validateUserParam, userController.getFriendRequests);

// DELETE /users/:user_id/friend_requests/:request_id - user can accept a friend request, or reject it, they can also rescind any friend request they've sent
router.delete("/:user_id/friend_requests/:request_id", validateToken, validateUserParam, userController.handleFriendRequest);

/**
 *  User Auth Endpoints
 */
// GET /users/auth/:auth_id
router.get("/auth/:auth_id", validateToken, userController.getUserByAuthId);

export default router;