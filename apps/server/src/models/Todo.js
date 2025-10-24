// Purpose: Define the Todo shape and constraints.
// Why: Central model enforces data validity at the DB layer.

import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true, // Required per spec
            trim: true,
            minlength: 1,
            maxlength: 200
        },
        description: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },
        done: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,      // createdAt / updatedAt
        versionKey: false      // cleaner JSON (no __v)
    }
);

export default mongoose.model("Todo", TodoSchema);
