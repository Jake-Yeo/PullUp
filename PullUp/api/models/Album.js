import { Schema } from "mongoose"; 
import photoSchema from "./Photo.js";

const albumSchema = new Schema( 
    {
        photos: {
            type: [photoSchema]
        }
    },
    {
        _id: true
    }
);

export default albumSchema;