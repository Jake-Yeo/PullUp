import mongoose from "mongoose";
import socialCircleSchema from "./SocialCircle.js";

const { Schema } = mongoose;

const socialCircleSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        members: [
            {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
        ],
    },
    {
        _id: true,
    }
);


const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        age: {
            type: Number,
            min: 0,
        },
        friends: [
            {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        socialCircles: [socialCircleSchema],
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;
