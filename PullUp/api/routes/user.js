import express from 'express';
import mongoose from 'mongoose';
import User from "../models/User.js";
import FriendRequest from '../models/FriendRequest.js';
import Pullup from '../models/Pullup.js';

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

// GET /users/:user_id/rsvps - List either pull up the user has been invited to (including rsvps), or pullup the user rsvped to
router.get("/:user_id/rsvps", async (req, res) => {
    try {

        const { type } = req.query;

        if (!type || !["invitation", "rsvp"].includes(type)) {
            return res.status(400).json({ error: "action must be 'invitation' or 'rsvp'" });
        }

        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const userExist = await User.exists({ _id: user_id });

        if (!userExist) {
            return res.status(404).json({ error: "User not found" });
        }

        if (type === "rsvp") {

            const pullups = await Pullup.find({
                invitees: {
                    $elemMatch: {
                        inviteeId: user_id,
                        rsvp: true
                    }
                }
            }).populate({
                path: "creator",
                select: "-email -age"
            });

            return res.status(200).json(pullups);
        } else {
            const pullups = await Pullup.find({
                "invitees.inviteeId": user_id
            }).populate({
                path: "creator",
                select: "-email -age"
            });

            return res.status(200).json(pullups);
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /users/:user_id/rsvps/:pullup_id - User accepts an invitation for a certain pullup
router.patch("/:user_id/rsvps/:pullup_id", async (req, res) => {
    try {
        const { action } = req.body;

        if (!action || !["accept", "reject"].includes(action)) {
            return res.status(400).json({ error: "action must be 'accept' or 'reject'" });
        }

        const { user_id, pullup_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(pullup_id)) {
            return res.status(400).json({ error: "Invalid pullup_id format" });
        }

        const rsvpValue = action === "accept";

        const pullup = await Pullup.findOneAndUpdate(
            {
                _id: pullup_id,
                "invitees.inviteeId": user_id
            },
            {
                $set: {
                    "invitees.$.rsvp": rsvpValue
                }
            },
            {
                new: true
            }
        );

        if (!pullup) {
            return res.status(404).json({ error: "Pullup not found or user is not invited" });
        }

        return res.status(200).json(pullup);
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

        await updatedUser.populate("socialCircles.members", "name");

        res.status(201).json(updatedUser.socialCircles);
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
            return res.status(400).json({ error: "Invalid social_circle_id format" });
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
            return res.status(400).json({ error: "Invalid social_circle_id format" });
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

        await updatedUser.populate("socialCircles.members", "name");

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
            return res.status(400).json({ error: "Invalid social_circle_id format" });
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

        await updatedUser.populate("socialCircles.members", "name")

        res.status(200).json(updatedUser.socialCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/** 
 * User Friends Endpoints 
 **/

// GET /users/:user_id/friends - List all friends for a user
router.get("/:user_id/friends", async (req, res) => {
    try {
        const { user_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const user = await User.findById(user_id).populate("friends");

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const friends = user.friends;

        res.status(200).json(friends);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /users/:user_id/friends/:friend_id - Send a friend request to a user
router.post("/:user_id/friends/:friend_id", async (req, res) => {
    try {

        const { user_id, friend_id } = req.params;

        if (user_id === friend_id) {
            return res.status(400).json({ error: "You cannot send a friend request to yourself" });
        }

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(friend_id)) {
            return res.status(400).json({ error: "Invalid friend_id format" });
        }

        const existingRequest = await FriendRequest.exists({
            $or: [{
                requesteeId: friend_id,
                requesterId: user_id
            }, {
                requesteeId: user_id,
                requesterId: friend_id
            }]

        })

        if (existingRequest) {
            return res.status(400).json({ error: "Friend request already pending" });
        }

        const newFriendRequest = new FriendRequest({
            requesteeId: friend_id,
            requesterId: user_id
        });

        const savedRequest = await newFriendRequest.save();
        res.status(201).json(savedRequest);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/friends/:friend_id - Remove a friend
router.delete("/:user_id/friends/:friend_id", async (req, res) => {
    let session = null;

    try {
        const { user_id, friend_id } = req.params;

        const check = validateUserId(user_id);
        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(friend_id)) {
            return res.status(400).json({ error: "Invalid friend_id format" });
        }

        session = await mongoose.startSession();
        session.startTransaction();

        const [updatedUser, updatedFriendUser] = await Promise.all([
            User.findOneAndUpdate(
                { _id: user_id, friends: friend_id },
                { $pull: { friends: friend_id } },
                { new: true, session }
            ).populate({ path: "friends", select: "name" }),
            User.findOneAndUpdate(
                { _id: friend_id, friends: user_id },
                { $pull: { friends: user_id } },
                { new: true, session }
            )
        ]);

        if (!updatedUser || !updatedFriendUser) {
            await session.abortTransaction();
            return res.status(404).json({ error: "User not found or friend not in your list" });
        }

        await session.commitTransaction();
        res.status(200).json(updatedUser.friends);
    } catch (error) {
        if (session) {
            await session.abortTransaction();
        }
        res.status(500).json({ error: error.message });
    } finally {
        if (session) {
            session.endSession();
        }
    }
});

// GET /users/:user_id/friend_requests - user can retrieve their list of incoming and outgoing friend requests
router.get("/:user_id/friend_requests", async (req, res) => {
    try {

        const { type } = req.query;

        if (!type || !["incoming", "outgoing"].includes(type)) {
            return res.status(400).json({ error: "action must be 'incoming' or 'outgoing'" });
        }

        const { user_id } = req.params;

        const check = validateUserId(user_id);

        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        const userExists = await User.exists({ _id: user_id });
        if (!userExists) {
            return res.status(404).json({ error: "User not found" });
        }

        let friendRequests = null;

        if (type === "incoming") {
            friendRequests = await FriendRequest.find({
                requesteeId: user_id
            }).populate("requesteeId")
                .populate({ path: "requesterId", select: "name" })
        } else {
            friendRequests = await FriendRequest.find({
                requesterId: user_id
            }).populate("requesterId")
                .populate({ path: "requesteeId", select: "name" })
        }

        res.status(200).json(friendRequests);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /users/:user_id/friend_requests/:request_id - user can accept a friend request, or reject it, they can also rescind any friend request they've sent
router.delete("/:user_id/friend_requests/:request_id", async (req, res) => {

    let session = null;

    try {

        const { action } = req.query;

        if (!action || !["accept", "reject", "rescind"].includes(action)) {
            return res.status(400).json({ error: "action must be 'accept', 'reject', or 'rescind'" });
        }

        const { user_id, request_id } = req.params;

        const check = validateUserId(user_id);

        if (!check.valid) {
            return res.status(check.status).json({ error: check.message });
        }

        if (!mongoose.Types.ObjectId.isValid(request_id)) {
            return res.status(400).json({ error: "Invalid request_id form" });
        }

        session = await mongoose.startSession();
        session.startTransaction();

        if (action === "rescind") {
            const friendRequest = await FriendRequest.findOne({
                _id: request_id,
                requesterId: user_id
            }).session(session);

            if (!friendRequest) {
                await session.abortTransaction();
                return res.status(404).json({ error: "Friend request not found" });
            }

            await FriendRequest.deleteOne({ _id: request_id }).session(session);

            await session.commitTransaction();
            return res.status(200).json({ message: "Friend request rescinded successfully" });
        }

        const friendRequest = await FriendRequest.findOne({
            _id: request_id,
            requesteeId: user_id
        }).session(session);

        if (!friendRequest) {
            await session.abortTransaction();
            return res.status(404).json({ error: "Friend request not found" });
        }

        const requesterId = friendRequest.requesterId;

        if (action === "accept") {

            const [updatedUser, updatedFriendUser] = await Promise.all([
                User.findByIdAndUpdate(user_id, {
                    $addToSet: { friends: requesterId }
                }, { session, new: true }),
                User.findByIdAndUpdate(requesterId, {
                    $addToSet: { friends: user_id }
                }, { session, new: true })
            ]);

            if (!updatedUser || !updatedFriendUser) {
                await session.abortTransaction();
                return res.status(404).json({ error: "Friendship relation updating failed" });
            }
        }

        await FriendRequest.deleteOne({ _id: request_id }).session(session);

        await session.commitTransaction();

        res.status(200).json({ message: "Friend request accepted/denied successfully" });
    } catch (error) {
        if (session) {
            await session.abortTransaction();
        }
        res.status(500).json({ error: error.message });
    } finally {
        if (session) {
            await session.endSession();
        }
    }
});


export default router