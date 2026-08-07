import mongoose from 'mongoose';
import User from "../models/User.js";
import FriendRequest from '../models/FriendRequest.js';
import { Pullup } from '../models/Pullup.js';
import { filterVisibleInvitees } from '../utils/filterRsvps.js';

export const createUser = async (req, res) => {
    try {
        const { name, username, email, age } = req.body;

        const authId = req.authId;

        if (!name || !email || age === undefined || age === null || !username) {
            return res.status(400).json({ error: "Missing either name, username, email, or age" });
        }

        if (!authId) {
            return res.status(400).json({ error: "Authentication token missing" });
        }

        const nameRegex = /^(?!\s+$)[a-zA-Z\s.']{1,50}$/;
        const usernameRegex = /^[a-zA-Z0-9_.-]{1,50}$/;

        if (!name || !nameRegex.test(name)) {
            return res.status(400).json({
                error: "Name can only contain letters, spaces, apostrophes, and periods; 50 characters max"
            });
        }

        if (!username || !usernameRegex.test(username)) {
            return res.status(400).json({
                error: "Username can only contain alphanumeric characters, hyphens, underscores, and periods; 50 characters max"
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { authId },
                { email: { $regex: new RegExp(`^${email}$`, 'i') } }
            ]
        });

        if (existingUser) {
            return res.status(409).json({ error: "Error: your email is already connected to an account." });
        }

        const existingUsername = await User.findOne({
            username: { $regex: new RegExp(`^${username}$`, 'i') }
        });

        if (existingUsername) {
            return res.status(409).json({ error: "Error username already exists." });
        }

        const user = new User({
            name,
            username,
            email,
            age,
            authId,
            friends: [],
            socialCircles: []
        });
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const { name, email, age, username } = req.body;
        const update = {};

        if (name !== undefined) {
            update.name = name;

            const nameRegex = /^(?!\s+$)[a-zA-Z\s.']{1,50}$/;

            if (!name || !nameRegex.test(name)) {
                return res.status(400).json({
                    error: "Name can only contain letters, spaces, apostrophes, and periods; 50 characters max"
                });
            }
        }

        if (username !== undefined) {
            update.username = username;

            const usernameRegex = /^[a-zA-Z0-9_.-]{1,50}$/;

            if (!username || !usernameRegex.test(username)) {
                return res.status(400).json({
                    error: "Username can only contain alphanumeric characters, hyphens, underscores, and periods; 50 characters max"
                });
            }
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
            const existing = await User.findOne({
                email: update.email,
                _id: { $ne: user_id }
            }).collation({ locale: 'en', strength: 2 });
            if (existing) {
                return res.status(409).json({ error: "Email already in use" });
            }
        }

        if (update.username) {
            const existingUsername = await User.findOne({
                username: update.username,
                _id: { $ne: user_id }
            }).collation({ locale: 'en', strength: 2 });

            if (existingUsername) {
                return res.status(409).json({ error: "Error username already exists." });
            }
        }

        const updatedUser = await User.findByIdAndUpdate(user_id, update, { new: true, runValidators: true })
            .populate("friends", "name")
            .populate("socialCircles.members", "name");;

        if (!updatedUser) {
            return res.status(404).json({ error: "Updated user not found" });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getUserByAuthId = async (req, res) => {
    try {
        const { auth_id } = req.params;

        if (!auth_id) {
            return res.status(400).json({ error: "AuthId is missing from request validation" });
        }

        const user = await User.findOne({ authId: auth_id })
            .populate("friends", "name username")
            .populate("socialCircles", "name");

        if (!user) {
            return res.status(404).json({ exists: false, error: "User not found in database" });
        }

        res.status(200).json({ exists: true, user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getUser = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const user = await User.findById(user_id)
            .populate("friends", "name")
            .populate("socialCircles.members", "name");

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const doesAuthIdExist = async (req, res) => {
    try {
        const { auth_id } = req.params;

        if (!auth_id) {
            return res.status(400).json({ error: "AuthId is missing from request parameters" });
        }

        const userExists = await User.exists({ authId: auth_id });

        return res.status(200).json({ exists: Boolean(userExists) });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const doesUserIdExist = async (req, res) => {
    try {
        const userId = req.params.userId || req.validatedUserId;

        if (!userId) {
            return res.status(400).json({ error: "UserId is missing from request" });
        }

        const userExists = await User.exists({ _id: userId });

        return res.status(200).json({ exists: Boolean(userExists) });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const doesUsernameExist = async (req, res) => {
    try {
        const username = req.params.username || req.query.username;

        if (!username) {
            return res.status(400).json({ error: "Username is missing from request" });
        }

        const userExists = await User.exists({ username })
            .collation({ locale: 'en', strength: 2 });

        return res.status(200).json({ exists: Boolean(userExists) });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const user = await User.findByIdAndDelete(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const RSVP_TYPES = ["invitation", "rsvp", "upcoming", "hosted"];

export const getUserRsvps = async (req, res) => {
    try {

        const { type } = req.query;

        if (!type || !RSVP_TYPES.includes(type)) {
            return res.status(400).json({ error: "type query parameter must be one of 'invitation', 'rsvp', 'upcoming', or 'hosted'" });
        }

        const user_id = req.validatedUserId;

        const userExist = await User.exists({ _id: user_id });

        if (!userExist) {
            return res.status(404).json({ error: "User not found" });
        }

        if (type === "upcoming") {
            const pullups = await Pullup.find({
                pullupDate: { $gte: new Date() },
                $or: [
                    { creator: user_id },
                    { "invitees.inviteeId": user_id },
                ],
            })
                .sort({ pullupDate: 1 })
                .populate("creator", "name")
                .populate("invitees.inviteeId", "name");

            const filteredPullups = filterVisibleInvitees(user_id, pullups)
            return res.status(200).json(filteredPullups);
        }

        if (type === "hosted") {
            const pullups = await Pullup.find({ creator: user_id })
                .sort({ pullupDate: 1 })
                .populate("creator", "name")
                .populate("invitees.inviteeId", "name");
            return res.status(200).json(pullups);
        }

        if (type === "rsvp") {
            const pullups = await Pullup.find({
                $or: [
                    { creator: user_id },
                    { invitees: { $elemMatch: { inviteeId: user_id, rsvp: true } } }
                ]
            })
                .populate("creator", "name")
                .populate("invitees.inviteeId", "name");

            const filteredPullups = filterVisibleInvitees(user_id, pullups)
            return res.status(200).json(filteredPullups);
        }

        const pullups = await Pullup.find({
            $or: [
                { creator: user_id },
                { "invitees.inviteeId": user_id }
            ]
        })
            .populate("creator", "name")
            .populate("invitees.inviteeId", "name");
        
        const filteredPullups = filterVisibleInvitees(user_id, pullups)
        return res.status(200).json(filteredPullups);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateUserRsvp = async (req, res) => {
    try {
        const { action } = req.body;

        if (!action || !["accept", "reject"].includes(action)) {
            return res.status(400).json({ error: "action body parameter must be either 'accept' or 'reject'" });
        }

        const user_id = req.validatedUserId;
        const { pullup_id } = req.params;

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
                returnDocument: 'after'
            }
        )
            .populate("creator", "name")
            .populate("invitees.inviteeId", "name");

        if (!pullup) {
            return res.status(404).json({ error: "Pullup or invitee not found" });
        }

        const filteredPullups = filterVisibleInvitees(user_id, [pullup])
        return res.status(200).json(filteredPullups[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getSocialCircles = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const user = await User.findById(user_id)
            .populate("socialCircles.members", "name");
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json(user.socialCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createSocialCircle = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const { name, circleMembers } = req.body;
        const trimmedName = typeof name === 'string' ? name.trim() : '';

        if (!trimmedName) {
            return res.status(400).json({ error: "Social circle name is required" });
        }
        
        if (trimmedName.length > 50) {
            return res.status(400).json({ error: "Social circle name must not be greater than 50 characters" });
        }

        const user = await User.findById(user_id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const normalizedName = trimmedName.toLocaleLowerCase();
        const duplicateCircle = user.socialCircles.some(
            circle => circle.name.trim().toLocaleLowerCase() === normalizedName
        );
        if (duplicateCircle) {
            return res.status(409).json({ error: "A social circle with this name already exists" });
        }

        if (!Array.isArray(circleMembers) || circleMembers.length < 2) {
            return res.status(400).json({ error: "circleMembers must be an array with at least 2 members" });
        }

        const newCircle = {
            name: trimmedName,
            members: circleMembers
        };

        user.socialCircles.push(newCircle);
        const updatedUser = await user.save();

        await updatedUser.populate("socialCircles.members", "name");

        res.status(201).json(updatedUser.socialCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getSocialCircleMembers = async (req, res) => {
    try {
        const user_id = req.validatedUserId;
        const social_circle_id = req.validatedSocialCircleId;

        const user = await User.findOne(
            { _id: user_id, "socialCircles._id": social_circle_id },
            { "socialCircles.$": 1 }
        ).populate("socialCircles.members", "name");

        if (!user) {
            return res.status(404).json({ error: "User or social circle not found" });
        }

        const circle = user.socialCircles[0];

        res.status(200).json(circle.members);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateSocialCircle = async (req, res) => {
    try {
        const user_id = req.validatedUserId;
        const social_circle_id = req.validatedSocialCircleId;
        const { members } = req.body;
        for (const member_id of members) {
            if (!mongoose.Types.ObjectId.isValid(member_id)) {
                return res.status(400).json({ error: `Invalid member_id format: ${member_id}` });
            }
        }

        const user = await User.findById(user_id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const circle = user.socialCircles.id(social_circle_id);
        if (!circle) {
            return res.status(404).json({ error: "Social circle not found" });
        }

        const uniqueMembers = [...new Set(members)];
        if (uniqueMembers.length < 2) {
            return res.status(400).json({ error: "body must be an array of 2 or more member IDs" });
        }
        circle.members = uniqueMembers;

        const updatedUser = await user.save();

        await updatedUser.populate("socialCircles.members", "name");

        const updatedCircle = updatedUser.socialCircles.id(social_circle_id);

        res.status(200).json(updatedCircle);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteSocialCircle = async (req, res) => {
    try {
        const user_id = req.validatedUserId;
        const social_circle_id = req.validatedSocialCircleId;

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

        await updatedUser.populate("socialCircles.members", "name");

        res.status(200).json(updatedUser.socialCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getFriends = async (req, res) => {
    try {
        const user_id = req.validatedUserId;

        const user = await User.findById(user_id).populate("friends", "name username");

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const friends = user.friends;

        res.status(200).json(friends);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const sendFriendRequest = async (req, res) => {
    try {

        const user_id = req.validatedUserId;
        const { friend_username } = req.params;

        if (!friend_username) {
            return res.status(400).json({ error: "Missing friend username" });
        }

        const friend = await User.findOne({ username: friend_username }).collation({ locale: 'en', strength: 2 });

        if (!friend) {
            return res.status(404).json({ error: "User does not exist" });
        }

        const friend_id = friend._id;

        if (user_id === friend_id.toString()) {
            return res.status(400).json({ error: "Cannot send friend request to yourself" });
        }

        const userFriends = await User.findOne({ _id: user_id }).populate('friends');

        const isAlreadyFriend = userFriends.friends.some(
            f => f._id.toString() === friend_id.toString()
        )

        if (isAlreadyFriend) {
            return res.status(400).json({ error: "Already friends with this user" })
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
            return res.status(409).json({ error: "Friend request already exists" });
        }

        const newFriendRequest = new FriendRequest({
            requesteeId: friend_id,
            requesterId: user_id
        });

        const savedRequest = (await newFriendRequest.save())
        await savedRequest.populate('requesteeId requesterId', 'name');
        res.status(201).json(savedRequest);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



export const removeFriend = async (req, res) => {
    const MIN_CIRCLE_SIZE = 2;
    try {
        const user_id = req.validatedUserId;
        const { friend_id } = req.params;

        const user = await User.findOne({ _id: user_id, friends: friend_id });

        // Remove friend_id from friends list and from this user's own social circles,
        // dropping any circle that would fall below MIN_CIRCLE_SIZE
        user.friends = user.friends.filter(f => !f.equals(friend_id));
        user.socialCircles = user.socialCircles.filter(circle => {
            circle.members = circle.members.filter(m => !m.equals(friend_id));
            return circle.members.length >= MIN_CIRCLE_SIZE;
        });

        const updatedUser = await user.save();
        await updatedUser.populate([
            { path: "friends", select: "name" },
            { path: "socialCircles.members", select: "name"}
        ]);

        try {
            const friendUser = await User.findOneAndUpdate(
                { _id: friend_id, friends: user_id },
                { $pull: { friends: user_id } },
                { returnDocument: 'after' }
            );

            if (!friendUser) {
                await User.updateOne(
                    { _id: user_id },
                    { $addToSet: { friends: friend_id } }
                );
                return res.status(404).json({ error: "Friend user profile not found or already unsynced." });
            }
        } catch (err) {
            await User.updateOne(
                { _id: user_id },
                { $addToSet: { friends: friend_id } }
            );
            return res.status(500).json({ error: "Failed to cleanly remove friendship." });
        }
        res.status(200).json({ friends: updatedUser.friends, socialCircles: updatedUser.socialCircles });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getFriendRequests = async (req, res) => {
    try {

        const { type } = req.query;

        if (!type || !["incoming", "outgoing"].includes(type)) {
            return res.status(400).json({ error: "type query parameter must be either 'incoming' or 'outgoing'" });
        }

        const user_id = req.validatedUserId;

        const userExists = await User.exists({ _id: user_id });
        if (!userExists) {
            return res.status(404).json({ error: "User not found" });
        }

        let friendRequests = null;

        if (type === "incoming") {
            friendRequests = await FriendRequest.find({ requesteeId: user_id }).populate("requesterId", "name");
        } else {
            friendRequests = await FriendRequest.find({ requesterId: user_id }).populate("requesteeId", "name");
        }

        res.status(200).json(friendRequests);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const handleFriendRequest = async (req, res) => {
    try {
        const { action } = req.query;

        if (!action || !["accept", "reject", "rescind"].includes(action)) {
            return res.status(400).json({ error: "action query parameter must be either 'accept', 'reject', or 'rescind'" });
        }

        const user_id = req.validatedUserId;
        const { request_id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(request_id)) {
            return res.status(400).json({ error: "Invalid request_id format" });
        }

        if (action === "rescind") {
            const friendRequest = await FriendRequest.findOne({
                _id: request_id,
                requesterId: user_id
            });

            if (!friendRequest) {
                return res.status(404).json({ error: "Friend request not found" });
            }

            await FriendRequest.deleteOne({ _id: request_id });
            res.status(200).json({ message: "Friend request rescinded successfully" });
            return;
        }

        const friendRequest = await FriendRequest.findOne({
            _id: request_id,
            requesteeId: user_id
        });

        if (!friendRequest) {
            return res.status(404).json({ error: "Friend request not found" });
        }

        const requesterId = friendRequest.requesterId;

        if (action === "accept") {
            await User.findByIdAndUpdate(user_id, { $addToSet: { friends: requesterId } });

            try {
                await User.findByIdAndUpdate(requesterId, { $addToSet: { friends: user_id } });
            } catch (err) {
                await User.findByIdAndUpdate(user_id, { $pull: { friends: requesterId } });
                return res.status(500).json({ error: "Failed to link friendship relation." });
            }
        }

        await FriendRequest.deleteOne({ _id: request_id });

        res.status(200).json({ message: "Friend request accepted/denied successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getFriendSocialCircles = async (req, res) => {
    try {
        const userId = req.validatedUserId;
        const { friend_id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(friend_id)) {
            return res.status(400).json({ error: 'Invalid friendID' });
        }

        const user = await User.findById(userId).populate('socialCircles.members', 'name');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const friendCircles = user.socialCircles.filter((circle) =>
            circle.members.some((member) => String(member._id) === String(friend_id))
        )
        res.status(200).json(friendCircles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
