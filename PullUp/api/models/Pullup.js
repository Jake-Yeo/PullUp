import mongoose from "mongoose";
import albumSchema from "./Album.js";

const { Schema } = mongoose;

const inviteeSchema = new Schema(
    {
        inviteeId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        rsvp: {
            type: Boolean,
            default: false,
            required: true
        },
    },
    {
        _id: true,
    }
);

const pullupSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        pullupDate: {
            type: Date,
            required: true,
        },
        allowPlusOnes: {
            type: Boolean,
            required: true,
        },
        description: {
            type: String,
            required: false,
            trim: true,
        },
        location: { // (e.g.) { lat: -34.397, lng: 150.644 }
            lat: Number,
            lng: Number
        },
        invitees: [inviteeSchema],
        creator: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        album: {
            type: albumSchema,
            required: true,
            ref: "Album"
        }
    },
    {
        timestamps: true,
    }
);

export const Pullup = mongoose.model("Pullup", pullupSchema);
export const Invitee = mongoose.model("Invitee", inviteeSchema);
