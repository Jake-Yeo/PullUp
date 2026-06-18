import { Schema } from "mongoose"; 

const photoSchema = new Schema( //  TODO: stub for MVP. Finalize in future milestone
    {
        creator: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        s3FilePath: {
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

export default photoSchema;