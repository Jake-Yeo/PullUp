import mongoose from "mongoose"; 

const { Schema } = mongoose;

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
        }
    },
    {
        _id: true,
        timestamps: true
    }
);

export const Photo = mongoose.model("Photo", photoSchema);
export default photoSchema;