import mongoose from "mongoose";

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
        dateCreated: {
            type: Date,
            required: true,
        },
        dateOfPullup: {
            type: Date,
            required: true,
        },
        plusOneAllowed: {
            type: Boolean,
            required: true,
        },
        description: {
            type: String,
            required: false,
            trim: true,
        },
        location: {
            type: String,
            required: false,
            trim: true,
        },
        invitees: [inviteeSchema],
        creator: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        }
    },
    {
        timestamps: true,
    }
);

const Pullup = mongoose.model("Pullup", pullupSchema);

export default Pullup;
