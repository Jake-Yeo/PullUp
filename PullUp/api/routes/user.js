import express from 'express';
import mongoose from 'mongoose';
import User from "../models/User.js";
const router = express.Router();

/**
 * User Helper Functions
 * - `validateUserId` returns a consistent object: { valid, status, message, id }
 */

const validateUserId = (user_id) => {
    if (user_id === undefined || user_id === null) {
        return { valid: false, status: 400, message: "Missing user_id" };
    }

    const idStr = (typeof user_id === 'string' ? user_id.trim() : String(user_id));
    if (!idStr) {
        return { valid: false, status: 400, message: "Empty user_id" };
    }

    if (!mongoose.Types.ObjectId.isValid(idStr)) {
        return { valid: false, status: 400, message: "Invalid user_id format" };
    }

    return { valid: true, status: 200, message: "OK", id: idStr };
}

/** 
 * User Endpoints 
 **/

// POST /users - Create a new user
router.post("/", async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!name || !email || age === undefined || age === null) {
            return res.status(400).json({ error: "Missing either name, email, or age" });
        }

        const user = new User({
            name,
            email,
            age,
            friends: [],
            socialCircles: []
        });
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /users/:user_id - Update a users information (name, age, email, etc)
router.patch("/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const { name, email, age } = req.body;
        const update = {};

        if (name !== undefined) {
            update.name = name;
        }
        if (email !== undefined) {
            update.email = email;
        }
        if (age !== undefined) {
            update.age = age;
        }

        if (Object.keys(update).length === 0) {
            return res.status(400).json({ error: "No fields provided to update" });
        }

        // Check email is not used by another user
        if (update.email) {
            const existing = await User.findOne({ email: update.email.toLowerCase(), _id: { $ne: user_id } });
            if (existing) {
                return res.status(409).json({ error: "Email already in use" });
            }
        }

        const updatedUser = await User.findByIdAndUpdate(user_id, update, { new: true, runValidators: true });

        if (!updatedUser) {
            return res.status(404).json({ error: "Updated user not found" });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /users/:user_id - Get all information about user (name, age, email, etc)
router.get("/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const user = await User.findById(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id - Delete a user
router.delete("/:user_id", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const user = await User.findByIdAndDelete(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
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
router.get("/:user_id/social_circles", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const user = await User.findById(user_id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json(user.socialCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /users/:user_id/social_circles - Create a new social circle for a user
router.post("/:user_id/social_circles", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Missing social circle name" });
        }

        const user = await User.findById(user_id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const newCircle = {
            name: name.trim(),
            members: []
        };

        user.socialCircles.push(newCircle);
        const updatedUser = await user.save();
        res.status(201).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /users/:user_id/social_circles/:social_circle_id - List all friends in a social circle for a certain user
router.get("/:user_id/social_circles/:social_circle_id", async (req, res) => {
    try {
        const { user_id, social_circle_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(social_circle_id)) {
            return res.status(400).json({ error: "Invalid social_circle_id" });
        }

        const user = await User.findOne(
            { _id: user_id, "socialCircles._id": social_circle_id },
            { "socialCircles.$": 1 }
        ).populate("socialCircles.members");

        if (!user) {
            return res.status(404).json({ error: "User or Social Circle not found" });
        }

        const circle = user.socialCircles[0];

        res.status(200).json(circle.members);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /users/:user_id/social_circles/:social_circle_id - Update a social circle for a user
router.patch("/:user_id/social_circles/:social_circle_id", async (req, res) => {
    try {
        const { user_id, social_circle_id } = req.params;
        const { action, member_id } = req.body;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(social_circle_id)) {
            return res.status(400).json({ error: "Invalid social_circle_id" });
        }

        if (!action || !["add", "remove"].includes(action)) {
            return res.status(400).json({ error: "action must be 'add' or 'remove'" });
        }

        if (!mongoose.Types.ObjectId.isValid(member_id)) {
            return res.status(400).json({ error: "Invalid member_id" });
        }

        const user = await User.findById(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const circle = user.socialCircles.id(social_circle_id);

        if (!circle) {
            return res.status(404).json({ error: "Social circle not found" });
        }

        if (action === "add") {
            if (circle.members.includes(member_id)) {
                return res.status(409).json({ error: "Member already in social circle" });
            }
            circle.members.push(member_id);
        } else if (action === "remove") {
            const index = circle.members.indexOf(member_id);
            if (index === -1) {
                return res.status(404).json({ error: "Member not in social circle" });
            }
            circle.members.splice(index, 1);
        }

        const updatedUser = await user.save();
        const updatedCircle = updatedUser.socialCircles.id(social_circle_id);

        res.status(200).json(updatedCircle);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/social_circles/:social_circle_id - Delete a users social circle
router.delete("/:user_id/social_circles/:social_circle_id", async (req, res) => {
    try {
        const { user_id, social_circle_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(social_circle_id)) {
            return res.status(400).json({ error: "Invalid social_circle_id" });
        }

        const user = await User.findById(user_id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const circle = user.socialCircles.id(social_circle_id);
        if (!circle) {
            return res.status(404).json({ error: "Social circle not found" });
        }

        circle.deleteOne();
        const updatedUser = await user.save();

        res.status(200).json({ message: "Social circle deleted successfully", user: updatedUser });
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