import mongoose from "mongoose";

const { Schema } = mongoose;

const friendRequestSchema = new Schema(
    {
        requester_id: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        requestee_id: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const FriendRequest = mongoose.model("FriendRequest", friendRequestSchema);

export default FriendRequest;