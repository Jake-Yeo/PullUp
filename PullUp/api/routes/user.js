import express from 'express';
const router = express.Router();

/** 
 * User Endpoints 
 **/

// POST /users - Create a new user
router.post("/", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for creating a user" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /users/:user_id - Update a users information (name, age, email, etc)
router.patch("/:user_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for updating user information" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /users/:user_id - Get all information about user (name, age, email, etc)
router.get("/:user_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for fetching user information" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id - Delete a user
router.delete("/:user_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for deleting user" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/** 
 * User RSVPs Endpoints 
 **/

// GET /users/:user_id/rsvps - List all pullups a user rsvps to
router.get("/:user_id/rsvps", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for fetching user RSVPs" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /users/:user_id/rsvps/:pullup_id - User accepts an invitation for a certain pullup
router.post("/:user_id/rsvps/:pullup_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for user accepting an invitation for a certain pullup" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/rsvps/:pullup_id - Delete a users RSVP
router.delete("/:user_id/rsvps/:pullup_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for deleting a users RSVP" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/** 
 * User Social Circle Endpoints 
 **/

// GET /users/:user_id/social_circles - List all social circles for a user
router.get("/:user_id/social_circles", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for fetching user social circles" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /users/:user_id/social_circles - Create a new social circle for a user
router.post("/:user_id/social_circles", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for creating a new social circle for user" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /users/:user_id/social_circles/:social_circle_id - List all friends in a social circle for a certain user
router.get("/:user_id/social_circles/:social_circle_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for fetching users friends for a certain social circle" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /users/:user_id/social_circles/:social_circle_id - Update a social circle for a user
router.patch("/:user_id/social_circles/:social_circle_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for updating social circle for user" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/social_circles/:social_circle_id - Delete a users social circle
router.delete("/:user_id/social_circles/:social_circle_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for deleting a users social_circle" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/** 
 * User Friends Endpoints 
 **/

// GET /users/:user_id/friends - List all friends for a user
router.get("/:user_id/friends", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for fetching user friends" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /users/:user_id/friends/:friend_id - Send a friend request to a user
router.post("/:user_id/friends/:friend_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for sending a friend request" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/friends/:friend_id - Remove a friend
router.delete("/:user_id/friends/:friend_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for removing a friend" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /users/:user_id/friend_requests - user can retrieve their list of incoming and outgoing friend requests
router.get("/:user_id/friend_requests", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for a user to get incoming and outgoing friend requests" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/friend_requests/:request_id - user can accept a friend request, or deny it, they can also rescind any friend request they've sent
router.delete("/:user_id/friend_requests/:request_id", (req, res) => {
    try {
        // MongoDB logic here
        res.status(200).json({ message: "Stub for deleting friend requests" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router