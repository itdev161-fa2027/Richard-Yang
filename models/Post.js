import mongoose from "mongoose";

//Categories for Posts
export const categories = [
    "Technology",
    "Lifestyle",
    "Education",
    "Entertainment"
];

const PostSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    body: {
        type: String,
        required: true,
    },
    createDate: {
        type: Date,
        default: Date.now,
    },
    
    //Update - requires category
    category: {
        type: String,
        required: true,
        enum: categories,
    },
});

const Post = mongoose.model('Post', PostSchema);
export default Post;