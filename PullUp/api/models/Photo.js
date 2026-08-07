import mongoose from "mongoose"; 

const { Schema } = mongoose;

const reactionSchema = new Schema(
    {
        reaction: {
            type: String,
            required: true,
            trim: true,
            enum: ["heart", "fire", "like"]
        },
        reactor: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        }
    }
);

const photoSchema = new Schema(
    {
        creator: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        fileKey: {
            type: String,
            required: true,
            trim: true
        },
        reactions: [reactionSchema],
        pullup: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Pullup"
        },
        dateTaken: {
            type: Schema.Types.Date,
            required: true
        }
    },
    {
        _id: true,
        timestamps: true
    }
);

export const Photo = mongoose.model("Photo", photoSchema);
export default photoSchema;