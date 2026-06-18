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
            type: Map,
            of: Number,
            required: false,
            trim: true,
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

const Pullup = mongoose.model("Pullup", pullupSchema);

export default Pullup;
